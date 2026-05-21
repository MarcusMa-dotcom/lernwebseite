import os
import csv
import hmac
import json
import uuid
import logging
from io import StringIO
from datetime import datetime, timezone
from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
log = logging.getLogger(__name__)

app = Flask(__name__)

# ── Payload-Größe hart begrenzen (64 KB reicht für alle 20 Fragen) ──────────
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

# ── CORS: nur eigene Origin erlauben, kein wildcard ──────────────────────────
CORS(app, resources={r"/api/*": {"origins": os.environ.get("ALLOWED_ORIGIN", "http://192.168.12.138")}})

# ── Rate-Limiting ────────────────────────────────────────────────────────────
limiter = Limiter(
    key_func=lambda: request.headers.get("X-Real-IP", get_remote_address()),
    app=app,
    default_limits=[],
    storage_uri="memory://",
)

DATA_DIR = os.environ.get("DATA_DIR", "/data")
RESPONSES_FILE = os.path.join(DATA_DIR, "responses.json")
TOKENS_FILE = os.path.join(DATA_DIR, "tokens.json")

ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD")
if not ADMIN_PASSWORD:
    raise RuntimeError("ADMIN_PASSWORD Umgebungsvariable muss gesetzt sein")

# Erlaubte Antwort-Keys (entsprechen exakt den Formularfeldern)
VALID_ANSWER_KEYS = {
    "q01_struktur", "q01_tempo", "q01_themenwahl", "q01_verstaendlichkeit",
    "q01_tiefe", "q01_interesse",
    "q02", "q03",
    "q04_mpegts", "q04_cdn", "q04_http", "q04_srt", "q04_smpte",
    "q04_sng", "q04_komprimierung", "q04_glasfaser",
    "q05", "q06", "q07", "q08",
    "q09_folien", "q09_demos", "q09_gruppenarbeit", "q09_praxisbsp", "q09_klausur",
    "q10", "q11", "q12",
    "q13_verstaendlichkeit", "q13_fragen", "q13_engagement",
    "q13_vorbereitung", "q13_atmosphaere", "q13_anpassung",
    "q14", "q15", "q16",
    "q17", "q18", "q19", "q20",
}
MAX_VALUE_LEN = 3000   # Freitext-Antworten
MAX_LIST_ITEMS = 10    # Mehrfachauswahl


def _load_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def _save_json(path, data):
    os.makedirs(DATA_DIR, exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


def _valid_token(token):
    try:
        uuid.UUID(str(token))
        return True
    except ValueError:
        return False


def _check_admin():
    """Timing-sicherer Passwortvergleich (verhindert Timing-Angriffe)."""
    provided = request.headers.get("X-Admin-Password", "")
    ok = hmac.compare_digest(provided, ADMIN_PASSWORD)
    if not ok:
        log.warning("Fehlgeschlagener Admin-Login von %s",
                    request.headers.get("X-Real-IP", request.remote_addr))
    return ok


def _sanitize_answers(raw):
    """Filtert unbekannte Keys, begrenzt Wertlängen."""
    clean = {}
    for key, value in raw.items():
        if key not in VALID_ANSWER_KEYS:
            continue
        if isinstance(value, list):
            clean[key] = [str(v)[:100] for v in value[:MAX_LIST_ITEMS]]
        elif isinstance(value, str):
            clean[key] = value[:MAX_VALUE_LEN]
    return clean


def _csv_safe(value):
    """Verhindert CSV-Injection: gefährliche Startzeichen mit ' escapen."""
    s = str(value)
    if s and s[0] in ('=', '+', '-', '@', '\t', '\r', '\n', '|'):
        return "'" + s
    return s


def _already_submitted(token, fp):
    entries = _load_json(TOKENS_FILE, [])
    for e in entries:
        if isinstance(e, dict):
            if _valid_token(token) and e.get("token") == token:
                return True
            if fp and len(fp) >= 4 and e.get("fp") == fp:
                return True
        else:
            if e == token:
                return True
    return False


# ── Endpoints ────────────────────────────────────────────────────────────────

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


@app.route("/api/evaluation/check", methods=["POST"])
@limiter.limit("30 per minute")
def check_token():
    data = request.get_json(silent=True) or {}
    token = str(data.get("token", ""))
    fp = str(data.get("fp", ""))
    return jsonify({"submitted": _already_submitted(token, fp)}), 200


@app.route("/api/evaluation/submit", methods=["POST"])
@limiter.limit("5 per minute; 20 per hour")
def submit():
    data = request.get_json(silent=True) or {}
    token = str(data.get("token", ""))
    fp = str(data.get("fp", ""))
    answers_raw = data.get("answers", {})

    if not _valid_token(token):
        return jsonify({"error": "Invalid token"}), 400

    if not isinstance(answers_raw, dict):
        return jsonify({"error": "Invalid answers"}), 400

    if _already_submitted(token, fp):
        return jsonify({"error": "Already submitted"}), 409

    answers = _sanitize_answers(answers_raw)

    entries = _load_json(TOKENS_FILE, [])
    entries.append({"token": token, "fp": fp})
    _save_json(TOKENS_FILE, entries)

    responses = _load_json(RESPONSES_FILE, [])
    responses.append({
        "id": str(uuid.uuid4()),
        "token": token,
        "fp": fp,
        "submitted_at": datetime.now(timezone.utc).isoformat(),
        "answers": answers,
    })
    _save_json(RESPONSES_FILE, responses)

    return jsonify({"success": True}), 200


@app.route("/api/evaluation/results", methods=["GET"])
@limiter.limit("60 per minute")
def results():
    if not _check_admin():
        return jsonify({"error": "Unauthorized"}), 401
    responses = _load_json(RESPONSES_FILE, [])
    # token/fp nicht an den Client zurückgeben
    safe = [
        {"id": r["id"], "submitted_at": r["submitted_at"], "answers": r.get("answers", {})}
        for r in responses
    ]
    return jsonify({"count": len(safe), "responses": safe}), 200


@app.route("/api/evaluation/export.csv", methods=["GET"])
@limiter.limit("10 per minute")
def export_csv():
    if not _check_admin():
        return jsonify({"error": "Unauthorized"}), 401
    responses = _load_json(RESPONSES_FILE, [])
    if not responses:
        return Response("no data", mimetype="text/csv")

    all_keys = set()
    for r in responses:
        all_keys.update(r.get("answers", {}).keys())

    fieldnames = ["id", "submitted_at"] + sorted(all_keys)
    out = StringIO()
    writer = csv.DictWriter(out, fieldnames=fieldnames, extrasaction="ignore")
    writer.writeheader()
    for r in responses:
        row = {
            "id": _csv_safe(r["id"]),
            "submitted_at": _csv_safe(r["submitted_at"]),
        }
        for k, v in r.get("answers", {}).items():
            row[k] = _csv_safe("|".join(v) if isinstance(v, list) else v)
        writer.writerow(row)

    return Response(
        out.getvalue(),
        mimetype="text/csv; charset=utf-8",
        headers={"Content-Disposition": "attachment; filename=evaluation_ergebnisse.csv"},
    )


@app.route("/api/evaluation/response/<response_id>", methods=["DELETE"])
@limiter.limit("30 per minute")
def delete_response(response_id):
    if not _check_admin():
        return jsonify({"error": "Unauthorized"}), 401

    if not _valid_token(response_id):
        return jsonify({"error": "Invalid id"}), 400

    responses = _load_json(RESPONSES_FILE, [])
    target = next((r for r in responses if r["id"] == response_id), None)
    if not target:
        return jsonify({"error": "Not found"}), 404

    responses = [r for r in responses if r["id"] != response_id]
    _save_json(RESPONSES_FILE, responses)

    token = target.get("token")
    entries = _load_json(TOKENS_FILE, [])
    entries = [
        e for e in entries
        if not (
            (isinstance(e, dict) and e.get("token") == token) or
            e == token
        )
    ]
    _save_json(TOKENS_FILE, entries)

    return jsonify({"success": True}), 200


@app.route("/api/evaluation/reset", methods=["POST"])
@limiter.limit("5 per minute")
def reset():
    if not _check_admin():
        return jsonify({"error": "Unauthorized"}), 401
    _save_json(RESPONSES_FILE, [])
    _save_json(TOKENS_FILE, [])
    return jsonify({"success": True}), 200


@app.errorhandler(413)
def too_large(_):
    return jsonify({"error": "Payload too large"}), 413


@app.errorhandler(429)
def rate_limited(_):
    return jsonify({"error": "Too many requests"}), 429


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
