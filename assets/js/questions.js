// ============================================================
//  Lernportal – Fragenkatalog
//  Alle Fragen aus echten Klausuren (2023, 2024, 2025)
// ============================================================

const QUESTIONS = [

  // ───────────── MPEG-TS ──────────────────────────────────

  {
    id: 1,
    category: "MPEG-TS",
    difficulty: "easy",
    question: "Welchen hexadezimalen Wert hat der Sync Byte in einem MPEG-TS-Paket?",
    options: ["0x00", "0x47", "0xFF", "0x1F"],
    correct: 1,
    explanation: "Jedes MPEG-TS-Paket beginnt mit dem Sync Byte 0x47 (dezimal: 71). Es dient dazu, den Beginn eines Pakets zu identifizieren und ist die Grundlage für die Paket-Synchronisation."
  },
  {
    id: 2,
    category: "MPEG-TS",
    difficulty: "easy",
    question: "Wie groß ist ein MPEG-TS-Paket?",
    options: ["128 Bytes", "512 Bytes", "188 Bytes", "256 Bytes"],
    correct: 2,
    explanation: "Ein MPEG-TS-Paket ist immer genau 188 Bytes groß: 4 Bytes Header + 184 Bytes Payload (Nutzdaten)."
  },
  {
    id: 3,
    category: "MPEG-TS",
    difficulty: "easy",
    question: "Wofür steht die Abkürzung PID im MPEG-Transportstrom?",
    options: ["Program Input Data", "Packet Input Descriptor", "Packet Identifier", "Program Index Data"],
    correct: 2,
    explanation: "PID (Packet Identifier) ist eine 13-Bit-Kennung im MPEG-TS-Header. Sie identifiziert den Inhalt eines Pakets und ordnet es einem bestimmten Datenstrom (Video, Audio, Tabellen etc.) zu."
  },
  {
    id: 4,
    category: "MPEG-TS",
    difficulty: "medium",
    question: "Was enthält die PAT (Program Association Table)?",
    options: [
      "Details über Video- und Audioformate eines Programms",
      "Eine Liste aller Programme im Transportstrom mit Verweis auf die PMT",
      "Zeitstempel zur Synchronisation der Datenströme",
      "Fehlerkorrekturdaten für den Transport"
    ],
    correct: 1,
    explanation: "Die PAT (PID 0) enthält eine Liste aller Programme im MPEG-TS und für jedes Programm die PID der zugehörigen PMT (Program Map Table). Sie ist der Startpunkt beim Decodieren."
  },
  {
    id: 5,
    category: "MPEG-TS",
    difficulty: "medium",
    question: "Wofür wird die PCR (Program Clock Reference) im MPEG-TS genutzt?",
    options: [
      "Zur Datenkomprimierung",
      "Als Paket-Identifikator",
      "Zur Synchronisation von Audio- und Videoströmen",
      "Für die Fehlerkorrektur"
    ],
    correct: 2,
    explanation: "Die PCR ist ein Zeitstempel, der in bestimmten Transportstrom-Paketen mitgesendet wird. Er ermöglicht es dem Empfänger, seinen Systemtakt (STC) mit dem Sendertakt zu synchronisieren – entscheidend für die lippensynchrone Wiedergabe."
  },
  {
    id: 6,
    category: "MPEG-TS",
    difficulty: "medium",
    question: "Welche PID hat die PAT (Program Association Table) standardmäßig?",
    options: ["PID 100", "PID 8191", "PID 1", "PID 0"],
    correct: 3,
    explanation: "Die PAT hat immer PID 0. Dies ist eine fest definierte, reservierte PID in MPEG-TS. PID 8191 (0x1FFF) ist das Null-Paket (Stuffing)."
  },
  {
    id: 7,
    category: "MPEG-TS",
    difficulty: "medium",
    question: "Was enthält die PMT (Program Map Table)?",
    options: [
      "Liste aller Programme im Transportstrom",
      "Details über die Zusammensetzung eines einzelnen Programms (Video-PID, Audio-PID, etc.)",
      "Informationen über verfügbare Dienste",
      "Satellitenkoordinaten"
    ],
    correct: 1,
    explanation: "Die PMT enthält für ein bestimmtes Programm alle PIDs der zugehörigen Elementarströme (Video, Audio, Untertitel etc.) sowie deren Codec-Typ. Jedes Programm hat seine eigene PMT."
  },
  {
    id: 8,
    category: "MPEG-TS",
    difficulty: "medium",
    question: "Was ist die SDT (Service Description Table) im MPEG-TS?",
    options: [
      "Ein Fehlerkorrekturbytes im Header",
      "Informationen über verfügbare Dienste/Kanäle im Transportstrom",
      "Ein Protokoll zur Schlüsselverteilung",
      "Die Tabelle mit allen Sendeprogrammen des Senders"
    ],
    correct: 1,
    explanation: "Die SDT (Teil von DVB-SI) enthält Informationen über die Dienste/Programme im Transportstrom – z.B. Dienst­name, Diensttyp (TV, Radio). Sie ergänzt die PAT/PMT um beschreibende Informationen."
  },
  {
    id: 9,
    category: "MPEG-TS",
    difficulty: "hard",
    question: "Wie geht ein DVB-T-Receiver beim Empfangen eines MPEG-TS vor, um z.B. die ARD zu finden?",
    options: [
      "Er liest zuerst die PMT, dann die PAT, dann den Videostrom",
      "Er liest den Sync Byte (0x47) → PAT (PID 0) → PMT der ARD → Video-/Audio-PIDs",
      "Er scannt alle PIDs durch, bis er das Bild findet",
      "Er liest die PCR und synchronisiert dann den Videostream"
    ],
    correct: 1,
    explanation: "Standardvorgehen: 1) Sync Byte 0x47 finden → 2) PAT bei PID 0 lesen → 3) PID der PMT für das gewünschte Programm ermitteln → 4) PMT lesen → 5) Video-PID und Audio-PID extrahieren → 6) Pakete dekodieren. Dies ist die Grundlage jedes DVB-Empfängers."
  },

  // ───────────── CDN ──────────────────────────────────────

  {
    id: 10,
    category: "CDN",
    difficulty: "easy",
    question: "Wofür steht die Abkürzung CDN?",
    options: [
      "Central Data Network",
      "Content Delivery Network",
      "Coded Distribution Node",
      "Content Decoding Network"
    ],
    correct: 1,
    explanation: "CDN = Content Delivery Network. Es ist ein verteiltes Netzwerk aus Servern (Edge-Server/PoP), die Inhalte geografisch nah beim Nutzer zwischenspeichern, um Latenzen zu reduzieren und Bandbreite am Ursprungsserver zu sparen."
  },
  {
    id: 11,
    category: "CDN",
    difficulty: "medium",
    question: "Wie funktioniert Anycast bei einem CDN?",
    options: [
      "Jeder Nutzer bekommt eine eigene dedizierte IP-Adresse",
      "Mehrere Server teilen dieselbe IP-Adresse, der Router wählt den nächstgelegenen",
      "Pakete werden an alle Server gleichzeitig gesendet",
      "Ein zentraler Server leitet alle Anfragen weiter"
    ],
    correct: 1,
    explanation: "Bei Anycast verwenden mehrere CDN-Server weltweit dieselbe IP-Adresse. Das Routing-Protokoll (BGP) leitet den Client automatisch zum nächstgelegenen/besten Server. Kein DNS-Lookup nötig – der Weg wird im Netz entschieden."
  },
  {
    id: 12,
    category: "CDN",
    difficulty: "medium",
    question: "Wie wird Geolokalisierung via DNS bei einem CDN eingesetzt?",
    options: [
      "Der DNS-Server gibt dem Client die IP des geografisch nächsten CDN-Servers zurück",
      "Der CDN-Server bestimmt anhand der GPS-Koordinaten die beste Route",
      "DNS blockiert Anfragen aus bestimmten Regionen",
      "Der Client wählt selbst den nächsten Server aus einer Liste"
    ],
    correct: 0,
    explanation: "Beim DNS-basierten Load Balancing fragt der Client den DNS-Server nach der IP-Adresse des CDN. Der DNS-Server kennt die IP des Clients und gibt die Adresse des geografisch nächsten Edge-Servers zurück. So wird Latenz minimiert."
  },
  {
    id: 13,
    category: "CDN",
    difficulty: "easy",
    question: "Wofür steht PoP im CDN-Kontext?",
    options: ["Point of Presence", "Packet over Protocol", "Point of Peering", "Protocol over Proxy"],
    correct: 0,
    explanation: "PoP (Point of Presence) bezeichnet einen CDN-Standort mit Servern, der geografisch nahe bei den Endnutzern platziert ist. Je mehr PoPs ein CDN hat, desto geringer ist die Latenz für die Nutzer."
  },

  // ───────────── HTTP STREAMING ────────────────────────────

  {
    id: 14,
    category: "HTTP Streaming",
    difficulty: "easy",
    question: "Wie heißt Apples HTTP-basiertes Streaming-Protokoll?",
    options: ["DASH", "RTMP", "HLS", "WebRTC"],
    correct: 2,
    explanation: "HLS (HTTP Live Streaming) ist Apples Protokoll für adaptives Streaming über HTTP. Es unterteilt den Stream in kurze Segmente (.ts-Dateien) und liefert eine Playlist (.m3u8), aus der der Client die passende Qualität wählt."
  },
  {
    id: 15,
    category: "HTTP Streaming",
    difficulty: "medium",
    question: "Was ist der Hauptvorteil von HTTP Streaming gegenüber RTMP?",
    options: [
      "Geringere Latenz",
      "Bessere Firewall-Kompatibilität und kein proprietärer Port",
      "Höhere Videoqualität",
      "Einfachere Implementierung auf dem Server"
    ],
    correct: 1,
    explanation: "HTTP-Streaming (HLS, DASH) läuft über Port 80/443 (HTTP/HTTPS) und ist damit Firewall-freundlich. RTMP nutzt Port 1935, der oft blockiert wird. Außerdem: kein proprietäres Plugin (Flash) nötig, CDN-fähig, adaptives Bitrate-Switching."
  },
  {
    id: 16,
    category: "HTTP Streaming",
    difficulty: "medium",
    question: "Wie hoch ist die typische Latenz bei HLS ohne Latenz-Optimierung?",
    options: ["1–2 Sekunden", "5 Sekunden", "Unter 500 ms", "20–30 Sekunden"],
    correct: 3,
    explanation: "Klassisches HLS hat eine Latenz von ca. 20–30 Sekunden, da mehrere Segmente (Standard: 6–10 Sekunden Länge × 3 Segmente) gepuffert werden. Low-Latency HLS (LL-HLS) reduziert dies auf 2–5 Sekunden."
  },
  {
    id: 17,
    category: "HTTP Streaming",
    difficulty: "medium",
    question: "Was ist der Vorteil von adaptivem Bitrate-Streaming (ABR)?",
    options: [
      "Konstante maximale Qualität für alle Nutzer",
      "Der Player wechselt automatisch die Qualitätsstufe je nach verfügbarer Bandbreite",
      "Reduzierung der Server-Last um 50%",
      "Kein Buffering mehr möglich"
    ],
    correct: 1,
    explanation: "Bei ABR (Adaptive Bitrate Streaming) wird der Stream in mehreren Qualitätsstufen bereitgestellt. Der Player misst die verfügbare Bandbreite und wechselt nahtlos zur passenden Qualität. Ergebnis: weniger Aussetzer, optimale Qualität unter aktuellen Netzwerkbedingungen."
  },
  {
    id: 18,
    category: "HTTP Streaming",
    difficulty: "medium",
    question: "Welchen Port nutzt RTMP standardmäßig?",
    options: ["80", "443", "8080", "1935"],
    correct: 3,
    explanation: "RTMP (Real-Time Messaging Protocol) von Adobe nutzt standardmäßig TCP-Port 1935. RTMPS (verschlüsselt) nutzt Port 443. Da Port 1935 oft in Firewalls blockiert ist, hat sich RTMP als Ingest-Protokoll gehalten, aber für die Auslieferung wurde HLS/DASH bevorzugt."
  },

  // ───────────── SRT ─────────────────────────────────────

  {
    id: 19,
    category: "SRT",
    difficulty: "easy",
    question: "Wofür steht die Abkürzung SRT?",
    options: [
      "Streaming Relay Transport",
      "Synchronized Remote Transfer",
      "Secure Reliable Transport",
      "Signal Routing Technology"
    ],
    correct: 2,
    explanation: "SRT = Secure Reliable Transport. Es ist ein Open-Source-Protokoll (entwickelt von Haivision), das zuverlässige, sichere und latenzarme Übertragung von Videostreams über das öffentliche Internet ermöglicht."
  },
  {
    id: 20,
    category: "SRT",
    difficulty: "easy",
    question: "Auf welchem Transportprotokoll basiert SRT?",
    options: ["TCP", "HTTP", "QUIC", "UDP"],
    correct: 3,
    explanation: "SRT basiert auf UDP, da UDP geringere Latenz als TCP hat. SRT ergänzt UDP um eigene Mechanismen für Zuverlässigkeit (ARQ), Fehlerkorrektur (FEC), Verschlüsselung (AES-128/256) und Überlastkontrolle."
  },
  {
    id: 21,
    category: "SRT",
    difficulty: "medium",
    question: "Was macht der 'Caller'-Modus bei SRT?",
    options: [
      "Wartet passiv auf eingehende Verbindungen",
      "Initiiert aktiv eine Verbindung zu einem Listener",
      "Schließt eine bestehende Verbindung",
      "Sendet ohne vorherigen Verbindungsaufbau"
    ],
    correct: 1,
    explanation: "Im Caller-Modus initiiert der SRT-Sender aktiv eine Verbindung zu einer bekannten Zieladresse (IP + Port). Vergleichbar mit einem Client in einer Client-Server-Architektur."
  },
  {
    id: 22,
    category: "SRT",
    difficulty: "medium",
    question: "Was macht der 'Listener'-Modus bei SRT?",
    options: [
      "Sendet aktiv Daten an mehrere Empfänger",
      "Wartet passiv auf eingehende Verbindungen auf einem definierten Port",
      "Initiiert eine Verbindung",
      "Überwacht die Netzwerkqualität"
    ],
    correct: 1,
    explanation: "Im Listener-Modus öffnet der SRT-Empfänger einen Port und wartet auf eingehende Verbindungsanfragen. Vergleichbar mit einem Server. Vorteil: Der Listener braucht keine feste IP des Callers zu kennen."
  },
  {
    id: 23,
    category: "SRT",
    difficulty: "hard",
    question: "Welche Fehlerkorrektursemechanismen hat SRT?",
    options: [
      "Nur FEC (Forward Error Correction)",
      "Nur ARQ (Automatic Repeat reQuest)",
      "Sowohl ARQ (Pakete werden bei Verlust neu angefordert) als auch FEC (redundante Pakete werden mitgesendet)",
      "Reed-Solomon-Codes"
    ],
    correct: 2,
    explanation: "SRT nutzt ARQ (Automatic Repeat reQuest): Verlorene Pakete werden vom Empfänger erkannt und beim Sender neu angefordert. Zusätzlich optional FEC (Forward Error Correction): Redundante Pakete werden mitgesendet, sodass verlorene Pakete rekonstruiert werden können, ohne sie neu anzufordern. FEC reduziert die Latenz bei der Fehlerkorrektur."
  },
  {
    id: 24,
    category: "SRT",
    difficulty: "medium",
    question: "Was ist der 'Rendezvous'-Modus bei SRT?",
    options: [
      "Beide Seiten versuchen gleichzeitig, eine Verbindung herzustellen",
      "Ein Relay-Server vermittelt die Verbindung",
      "Multicast-Modus für mehrere Empfänger",
      "Verschlüsselter Tunnel-Modus"
    ],
    correct: 0,
    explanation: "Im Rendezvous-Modus versuchen beide Endpunkte gleichzeitig, eine Verbindung herzustellen. Dies ist nützlich bei NAT-Problemen (beidseitige Firewall), da beide Seiten die Ports gegenseitig öffnen. Beide Seiten müssen IP und Port des anderen kennen."
  },

  // ───────────── SMPTE ST 2110 ────────────────────────────

  {
    id: 25,
    category: "SMPTE ST 2110",
    difficulty: "easy",
    question: "Was definiert SMPTE ST 2110-20?",
    options: [
      "Audio-Transport über IP",
      "Zeitstempel und Synchronisation",
      "Unkomprimiertes Video über IP",
      "Hilfsdaten und Metadaten"
    ],
    correct: 2,
    explanation: "ST 2110-20 definiert den Transport von unkomprimiertem Video über IP-Netzwerke (RTP/UDP/IP). Hierfür wird das Video in RTP-Pakete aufgeteilt und mit Timing-Informationen versehen."
  },
  {
    id: 26,
    category: "SMPTE ST 2110",
    difficulty: "easy",
    question: "Was definiert SMPTE ST 2110-30?",
    options: [
      "Unkomprimiertes Video",
      "Hilfsdaten",
      "Zeitsynchronisation",
      "Unkomprimiertes PCM-Audio über IP (basierend auf AES67)"
    ],
    correct: 3,
    explanation: "ST 2110-30 definiert den Transport von unkomprimiertem PCM-Audio über IP. Es basiert auf dem AES67-Standard und ermöglicht professionelle Audio-Übertragung mit hoher Qualität."
  },
  {
    id: 27,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Wofür wird PTP (Precision Time Protocol / IEEE 1588) in ST 2110-Netzwerken benötigt?",
    options: [
      "Zur Verschlüsselung der Medienströme",
      "Als Routing-Protokoll für Multicast",
      "Zur hochpräzisen Synchronisation aller Geräte auf einen gemeinsamen Zeitreferenz",
      "Zur Fehlererkennung im Netzwerk"
    ],
    correct: 2,
    explanation: "In ST 2110 müssen Video, Audio und Metadaten aus unterschiedlichen Quellen genau synchron sein. PTP (IEEE 1588v2) synchronisiert alle Geräte auf einen Grandmaster-Clock mit einer Genauigkeit im Nanosekunden-Bereich – unverzichtbar für lippensynchrone professionelle Produktion."
  },
  {
    id: 28,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Wofür steht NMOS IS-04?",
    options: [
      "Audio Channel Mapping",
      "Event und Tally (GPIO)",
      "Verbindungsmanagement (Connection API)",
      "Discovery & Registration (Erkennung und Registrierung von Geräten)"
    ],
    correct: 3,
    explanation: "NMOS IS-04 (von AMWA) ist die Discovery & Registration API. Sie ermöglicht es, ST 2110-Geräte (Nodes, Sources, Senders, Receivers) automatisch im Netzwerk zu erkennen und zentral zu verwalten."
  },
  {
    id: 29,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Wofür wird NMOS IS-07 genutzt?",
    options: [
      "Verbindungsaufbau zwischen Sender und Empfänger",
      "Event & Tally – Austausch von Steuersignalen (GPIO-Funktion)",
      "Audio-Routing",
      "Netzwerkkonfiguration"
    ],
    correct: 1,
    explanation: "NMOS IS-07 (Event & Tally) ist eine API für den Transport von Steuersignalen und GPIO-Zuständen. Es ermöglicht es einer Quelle, ihren Zustand (z.B. Tally-Licht: on-air/ready) an abonnierte Empfänger zu übermitteln."
  },
  {
    id: 30,
    category: "SMPTE ST 2110",
    difficulty: "hard",
    question: "Was ist der Unterschied zwischen SMPTE ST 2022-6 und SMPTE ST 2110?",
    options: [
      "ST 2022-6 ist neuer und effizienter",
      "ST 2022-6 transportiert SDI als gesamtes Signal über IP, ST 2110 trennt Video, Audio und Metadaten in separate elementare Ströme",
      "ST 2110 unterstützt nur SD-Auflösung",
      "ST 2022-6 basiert auf Multicast, ST 2110 nur auf Unicast"
    ],
    correct: 1,
    explanation: "ST 2022-6 'verpackt' das komplette SDI-Signal (inkl. aller enthaltenen Daten) als IP-Stream – ein großer Blob. ST 2110 dagegen trennt Video (2110-20), Audio (2110-30) und Metadaten (2110-40) in separate, unabhängige IP-Ströme. Das gibt mehr Flexibilität (z.B. Audio-Routing ohne Video) ist aber komplexer."
  },

  // ───────────── SNG ─────────────────────────────────────

  {
    id: 31,
    category: "SNG",
    difficulty: "easy",
    question: "Wofür steht die Abkürzung SNG?",
    options: [
      "Satellite News Gathering",
      "Signal Network Gateway",
      "Satellite Network Generator",
      "Streaming News Generation"
    ],
    correct: 0,
    explanation: "SNG = Satellite News Gathering. Es bezeichnet mobile Satellitenübertragungseinheiten (SNG-Fahrzeuge/Koffer), mit denen TV-Teams Liveschalten über Satellit realisieren – typischerweise im Ku-Band."
  },
  {
    id: 32,
    category: "SNG",
    difficulty: "medium",
    question: "Wofür steht OMT und was macht es in einer SNG?",
    options: [
      "Output Media Terminal – gibt das Signal aus",
      "Orthogonal Mode Transducer – trennt/kombiniert horizontale und vertikale Polarisation",
      "Output Monitor Terminal – zeigt das Bild an",
      "Optical Module Transmitter – wandelt das Signal in Licht um"
    ],
    correct: 1,
    explanation: "OMT (Orthogonal Mode Transducer) ist ein Wellenleiter-Bauteil, das horizontale und vertikale Polarisation voneinander trennt. Im Feedhorn der Antenne ermöglicht er gleichzeitiges Senden und Empfangen auf verschiedenen Polarisationsebenen."
  },
  {
    id: 33,
    category: "SNG",
    difficulty: "medium",
    question: "Was macht der HPA (High Power Amplifier) in einer SNG?",
    options: [
      "Empfängt das Satellitensignal",
      "Wandelt Ku-Band in L-Band um",
      "Verstärkt das Sendesignal auf die nötige Leistung (z.B. 100–400 W) für den Uplink",
      "Moduliert das Videosignal"
    ],
    correct: 2,
    explanation: "Der HPA (auch 'Power Amplifier') verstärkt das Sendesignal der SNG-Anlage auf die benötigte Sendeleistung (typisch 50–400 W SSPA oder bis 1 kW TWTA). Ohne ausreichende Leistung kann das Signal den Satelliten nicht erreichen."
  },
  {
    id: 34,
    category: "SNG",
    difficulty: "medium",
    question: "In welchem Frequenzband sendet eine typische SNG beim Uplink?",
    options: ["S-Band (2–4 GHz)", "L-Band (1–2 GHz)", "Ku-Band (14–14,5 GHz)", "Ka-Band (26–40 GHz)"],
    correct: 2,
    explanation: "SNGs senden im Ku-Band-Uplink (ca. 14,0–14,5 GHz) zum Satelliten. Der Satellit empfängt und sendet den Downlink auf ca. 10,7–12,75 GHz. Das L-Band (950 MHz–2,15 GHz) ist das Signal NACH dem LNB im Kabel."
  },
  {
    id: 35,
    category: "SNG",
    difficulty: "hard",
    question: "Eine SNG sendet auf 14,2 GHz vertikal. Sie sollen folgende Signale empfangen: 11,2 GHz vertikal, 11,4 GHz horizontal, 12,3 GHz vertikal. Wo kann es zu Problemen kommen?",
    options: [
      "Beim Empfang von 11,4 GHz horizontal, da die Polarisation inkompatibel ist",
      "Beim Empfang von 11,2 GHz vertikal und 12,3 GHz vertikal, da dieselbe Polarisation wie der eigene Uplink stört",
      "Beim Empfang aller drei Signale, da Ku-Band nicht gleichzeitig senden und empfangen kann",
      "Keine Probleme, da Uplink und Downlink auf unterschiedlichen Frequenzen liegen"
    ],
    correct: 1,
    explanation: "Das eigene Sendesignal (14,2 GHz vertikal) erzeugt starke Interferenz auf der vertikalen Polarisationsebene. Die Empfangssignale 11,2 GHz vertikal und 12,3 GHz vertikal könnten gestört werden. 11,4 GHz horizontal ist unproblematisch, da die Polarisation (horizontal) senkrecht zum eigenen Sendesignal (vertikal) steht."
  },
  {
    id: 36,
    category: "SNG",
    difficulty: "hard",
    question: "Wie berechnet sich der Azimuth-Winkel? Standort Berlin (13° E), Satellit auf 9° E – welcher Azimuth ergibt sich?",
    options: ["171°", "184°", "177°", "195°"],
    correct: 1,
    explanation: "Formel: Azimuth = Standort (in °E) + 180° − Satellitenstandort (in °E) = 13° + 180° − 9° = 184°. Bei einem Standort westlich des Satelliten (z.B. London 0°E mit Satellit bei 9°E) ergibt sich: 0° + 180° − 9° = 171°."
  },
  {
    id: 37,
    category: "SNG",
    difficulty: "medium",
    question: "Wozu dient ein Spektrum-Analyzer bei einer SNG?",
    options: [
      "Zur Videokomprimierung",
      "Zum Überprüfen ob der belegte Satellitenkanal frei ist und zur Kontrolle des eigenen Sendesignals",
      "Zur GPS-Positionsbestimmung",
      "Als Ersatz für den LNB"
    ],
    correct: 1,
    explanation: "Der Spektrum-Analyzer zeigt das Frequenzspektrum des Satelliten an. Damit kann der SNG-Techniker: 1) Prüfen, ob der geplante Transponder/Kanal frei ist (kein anderer Nutzer aktiv), 2) Das eigene Sendesignal kontrollieren (Signalstärke, Mittenfrequenz, Bandbreite), 3) Nachbarkanäle überwachen."
  },
  {
    id: 38,
    category: "SNG",
    difficulty: "medium",
    question: "Was macht der Waveguide Switch in einer SNG?",
    options: [
      "Er verstärkt das Signal",
      "Er schaltet zwischen Sende- und Empfangsbetrieb oder zwischen verschiedenen Feedhorns um",
      "Er moduliert das Sendesignal",
      "Er wandelt das Signal von Ku auf Ka-Band um"
    ],
    correct: 1,
    explanation: "Der Waveguide Switch (Wellenleiter-Umschalter) schaltet den Übertragungsweg im Wellenleiter um – z.B. zwischen Sende- und Empfangsbetrieb, zwischen verschiedenen Antennen oder Feedhorns. Er ermöglicht flexible Konfiguration des HF-Pfads."
  },
  {
    id: 39,
    category: "SNG",
    difficulty: "medium",
    question: "Was macht der LNB und wie funktioniert die Frequenzumrechnung?",
    options: [
      "LNB verstärkt das Sendesignal (Uplink) auf hohe Leistung",
      "LNB (Low Noise Block) empfängt das Ku-Band-Signal (~10,7–12,75 GHz), mischt es mit dem LO auf L-Band (950–2150 MHz) herunter",
      "LNB wandelt digitale Signale in analoge um",
      "LNB filtert Störsignale aus dem Empfangssignal"
    ],
    correct: 1,
    explanation: "Der LNB (Low Noise Block Downconverter) befindet sich am Feedhorn. Er verstärkt das schwache Empfangssignal rauscharm und mischt es mit dem lokalen Oszillator (LO): Bei Ku-Band low (10,7–11,7 GHz) ist LO = 9,75 GHz; bei Ku-Band high (11,7–12,75 GHz) ist LO = 10,6 GHz. Das Ergebnis ist das L-Band-Signal (950–2150 MHz), das über Kabel zum IRD geführt wird."
  },
  {
    id: 40,
    category: "SNG",
    difficulty: "hard",
    question: "Die Downlink-Frequenz einer SNG ist 12.125 GHz. Berechnen Sie die L-Band-Frequenz mit der Faustformel.",
    options: ["1.525 MHz", "2.375 MHz", "1.525 GHz", "1.375 GHz"],
    correct: 2,
    explanation: "12,125 GHz liegt im Ku-Band high (>11,7 GHz), daher LO = 10,6 GHz. L-Band = 12,125 − 10,6 = 1,525 GHz. Überprüfung: liegt im L-Band-Bereich 950–2150 MHz ✓"
  },

  // ───────────── KOMPRIMIERUNG ────────────────────────────

  {
    id: 59,
    category: "Komprimierung",
    difficulty: "medium",
    question: "Was repräsentiert der DC-Koeffizient in einer DCT-Koeffizientenmatrix?",
    options: [
      "Den Koeffizienten mit der höchsten Frequenz im Block",
      "Den Mittelwert (Gleichanteil) aller 64 Pixelwerte des 8×8-Blocks",
      "Die Farbsättigung des Blocks",
      "Die Differenz zum Koeffizienten des vorherigen Blocks"
    ],
    correct: 1,
    explanation: "Der DC-Koeffizient (Frequenz 0, oben links in der Matrix) ist der Mittelwert aller 64 Pixelwerte des Blocks. Er trägt den größten Anteil der visuellen Information. Alle anderen 63 Koeffizienten heißen AC-Koeffizienten und repräsentieren die Wechselanteile (Frequenzinhalte) des Blocks."
  },
  {
    id: 60,
    category: "Komprimierung",
    difficulty: "medium",
    question: "Warum werden DCT-Koeffizienten nach der Quantisierung im Zig-Zag-Muster ausgelesen?",
    options: [
      "Um die Farbkanäle Y, Cb, Cr zu trennen",
      "Um die Blockgröße von 8×8 auf 4×4 zu reduzieren",
      "Damit die vielen Nullen der hohen Frequenzen am Ende gebündelt werden – optimal für Run-Length-Coding",
      "Um die Reihenfolge für B-Frames festzulegen"
    ],
    correct: 2,
    explanation: "Der Zig-Zag-Scan liest die 64 Koeffizienten von DC (oben links, niedrige Frequenz) bis zur höchsten Frequenz (unten rechts) aus. Da hohe Frequenzen nach Quantisierung meist 0 sind, entsteht am Ende eine lange Folge von Nullen – '48× Null' kodiert RLC als ein einziges kurzes Symbol. Das ist der Kern der Kompressions­effizienz."
  },
  {
    id: 61,
    category: "Komprimierung",
    difficulty: "hard",
    question: "Warum ist die Energiekonzentration in niedrigen DCT-Frequenzen entscheidend für effektive Bildkomprimierung?",
    options: [
      "Weil niedrige Frequenzen die Chrominanzinformation enthalten, die das Auge nicht wahrnimmt",
      "Weil natürliche Bilder fast alle visuell wichtige Information in niedrigen Frequenzen konzentrieren – Hochfrequenz-Koeffizienten können auf 0 gesetzt werden, ohne sichtbaren Qualitätsverlust",
      "Weil die DCT nur Frequenzen bis 4 kHz berechnen kann",
      "Weil hohe Frequenzen gesetzlich geschützte Information enthalten"
    ],
    correct: 1,
    explanation: "In natürlichen Bildern sind benachbarte Pixel meist ähnlich (geringe 'Turbulenz'). Die DCT macht das messbar: Fast alle Energie steckt im DC- und den ersten AC-Koeffizienten (oben links). Bereits ~50% der Basismuster reichen oft aus, um ein Bild nahezu verlustfrei darzustellen. Hochfrequenz-Koeffizienten werden durch Quantisierung auf 0 gesetzt → lange Nullfolgen → RLC + Huffmann komprimieren extrem effizient."
  },
  {
    id: 43,
    category: "Komprimierung",
    difficulty: "medium",
    question: "Wofür steht DCT in der Bildkomprimierung?",
    options: [
      "Dynamic Color Table",
      "Digital Compression Technology",
      "Discrete Cosine Transform",
      "Direct Color Transfer"
    ],
    correct: 2,
    explanation: "Die DCT (Diskrete Kosinustransformation) wandelt einen Bildblock (8×8 Pixel) aus dem Bildbereich (Pixelwerte) in den Frequenzbereich um. Niedrige Frequenzen (grobe Strukturen) werden mit hoher Genauigkeit gespeichert, hohe Frequenzen (feine Details) können stärker quantisiert/weggelassen werden."
  },
  {
    id: 44,
    category: "Komprimierung",
    difficulty: "medium",
    question: "Was ist der Huffmann-Algorithmus in der Datenkomprimierung?",
    options: [
      "Ein Verfahren zur Bewegungsschätzung zwischen Frames",
      "Variable Length Coding – häufige Symbole bekommen kürzere Codes",
      "Ein Blockcompressionsverfahren für 8×8-Blöcke",
      "Ein Verfahren zur Rauschunterdrückung"
    ],
    correct: 1,
    explanation: "Der Huffmann-Algorithmus ist eine verlustfreie Entropiecodierung. Häufig vorkommende Symbole/Werte werden mit kurzen Bitfolgen codiert, seltenere mit längeren – ähnlich dem Morsealphabet. Zusammen mit Run-Length-Coding (RLC) wird er in JPEG und MPEG eingesetzt."
  },
  {
    id: 46,
    category: "Komprimierung",
    difficulty: "medium",
    question: "Was ist das Jevons-Paradox in Bezug auf Datenkomprimierung?",
    options: [
      "Je besser die Komprimierung, desto schlechter die Qualität",
      "Effizientere Komprimierung führt zu insgesamt mehr Datenverbrauch, nicht weniger",
      "Verlustfreie Komprimierung ist immer besser als verlustbehaftete",
      "Höhere Bandbreite reduziert die Latenz linear"
    ],
    correct: 1,
    explanation: "Das Jevons-Paradox (nach William Stanley Jevons) besagt: 'Die Effizienz, mit der eine Ressource genutzt wird, tendiert dazu, deren Verbrauchsrate zu erhöhen (statt sie zu reduzieren).' Bei Video: Bessere Codecs ermöglichen HD/4K/8K statt die Bandbreite zu sparen. Der Gesamtdatenverbrauch steigt."
  },
  {
    id: 47,
    category: "Komprimierung",
    difficulty: "hard",
    question: "Warum sind Intra-Codecs (z.B. ProRes, DNxHD) für die Produktion vorzuziehen?",
    options: [
      "Sie erreichen niedrigere Dateigrößen als Long-GOP-Codecs",
      "Jeder Frame ist unabhängig decodierbar – schneller Schnitt, kein langer Recovery nach Fehlern, bessere Suchfunktion",
      "Sie unterstützen mehr Farbräume",
      "Sie sind kostenlos verfügbar"
    ],
    correct: 1,
    explanation: "Bei Intra-Codecs (I-Only-Codecs) ist jeder Frame vollständig und unabhängig. Vorteile: 1) Schnelle Random Access (Schnitt ohne GOP-Abhängigkeit), 2) Fehler betreffen nur einzelne Frames (nicht ganze GOPs), 3) Einfachere Nachbearbeitung. Long-GOP-Codecs (H.264, H.265) sind kleiner, aber bei Fehlern muss der Decoder vom letzten I-Frame neu beginnen."
  },

  // ───────────── GLASFASERTECHNIK ─────────────────────────

  {
    id: 48,
    category: "Glasfasertechnik",
    difficulty: "medium",
    question: "Was ist der Unterschied zwischen einer türkisen (OM3/OM4) und einer neongelben (OS2) Glasfaser?",
    options: [
      "Türkis = Singlemode (9 µm Kern), Neongelb = Multimode (50 µm Kern)",
      "Türkis = Multimode (OM3/OM4, 50 µm Kern, kurze Distanzen bis 550 m), Neongelb = Singlemode (OS2, 9 µm Kern, große Distanzen km)",
      "Beide sind Multimode, aber unterschiedliche Wellenlängen",
      "Türkis = Singlemode für Weitverkehr, Neongelb = Multimode für lokale Netze"
    ],
    correct: 1,
    explanation: "Türkis (Aqua) = OM3/OM4-Multimode-Faser: 50 µm Kern, mehrere Lichtmodi, Wellenlänge 850 nm, Reichweite bis 300 m (OM3) bzw. 550 m (OM4) bei 10 Gbit/s. Neongelb = OS2 Singlemode-Faser: 9 µm Kern, nur ein Lichtmodus, Wellenlänge 1310/1550 nm, Reichweite mehrere km bis hunderte km."
  },
  {
    id: 49,
    category: "Glasfasertechnik",
    difficulty: "medium",
    question: "Was ist der Unterschied zwischen OM2 (orange) und OS2 (neongelb)?",
    options: [
      "OM2 = Singlemode, OS2 = Multimode",
      "OM2 = Multimode (50 µm, LED-optimiert, bis 82 m @ 10 Gbit/s), OS2 = Singlemode (9 µm, Laser, km-Reichweite)",
      "Beide sind Singlemode-Fasern mit verschiedenen Wellenlängen",
      "OM2 = Kupfer-Glasfaser-Hybrid, OS2 = reine Glasfaser"
    ],
    correct: 1,
    explanation: "OM2 (orange): Multimode-Faser, 50 µm Kern, für ältere LED-Quellen optimiert, Reichweite bis 82 m bei 10 Gbit/s – heute für Neuinstallationen kaum mehr empfohlen. OS2 (neongelb): Singlemode-Faser, 9 µm Kern, laseroptimiert, Reichweite mehrere km – für WAN, Gebäudeverbindungen, professionelle Strecken."
  },
  {
    id: 50,
    category: "Glasfasertechnik",
    difficulty: "easy",
    question: "Welches Prinzip hält das Licht in einer Glasfaser?",
    options: [
      "Magnetische Resonanz",
      "Totalreflexion",
      "Beugung",
      "Interferenz"
    ],
    correct: 1,
    explanation: "Totalreflexion: Der Kern der Glasfaser hat einen höheren Brechungsindex als der Mantel. Wenn Licht im Kern auf die Kern-Mantel-Grenze trifft und der Einfallswinkel größer als der kritische Winkel ist, wird es vollständig reflektiert und bleibt im Kern gefangen."
  },

  // ───────────── WIRESHARK / ST 2110-30 ──────────────────

  {
    id: 54,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Wie muss man in Wireshark vorgehen, um ST 2110-30 Audio-RTP-Pakete korrekt zu dekodieren?",
    options: [
      "Wireshark erkennt RTP über UDP automatisch",
      "Filter 'rtp' in die Suchleiste eingeben",
      "Rechtsklick auf ein UDP-Paket → 'Decode As' → RTP auswählen",
      "Unter Edit → Preferences → RTP aktivieren"
    ],
    correct: 2,
    explanation: "ST 2110-30 nutzt UDP für den Transport. Wireshark kann RTP nicht automatisch von normalem UDP unterscheiden, weil kein fixer Port verwendet wird. Lösung: Rechtsklick auf ein UDP-Paket des Streams → 'Decode As' → RTP. Danach werden RTP-Header, Sequenznummern und Timestamps korrekt angezeigt."
  },
  {
    id: 55,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Welchen TTL-Wert haben PTP-Pakete (Delay_Resp, Sync) in einem ST 2110-Netzwerk und was bedeutet das?",
    options: [
      "TTL = 64 – Standard für Internet-Routing",
      "TTL = 128 – für Windows-Systeme typisch",
      "TTL = 255 – maximale Reichweite",
      "TTL = 1 – link-local, das Paket verlässt das direkte Subnetz nicht"
    ],
    correct: 3,
    explanation: "PTP-Pakete haben TTL = 1. Das bedeutet: Sobald ein Router das Paket empfängt und den TTL um 1 decrementiert, ergibt sich TTL = 0 – das Paket wird verworfen. PTP ist bewusst link-local ausgelegt, da Boundary Clocks in den Switches die Zeitinformation lokal verarbeiten und weiterleiten. Fremde Netzwerke werden nicht beeinflusst."
  },
  {
    id: 56,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "In welchem IP-Multicast-Adressbereich liegen typische ST 2110-Streams?",
    options: [
      "224.0.0.0/4 (gesamter Multicast-Bereich)",
      "239.0.0.0/8 (administrativer Scope, RFC 2365)",
      "192.168.0.0/16 (privates Unicast)",
      "ff00::/8 (IPv6-Multicast)"
    ],
    correct: 1,
    explanation: "ST 2110-Streams nutzen den administrativen IPv4-Multicast-Bereich 239.0.0.0/8 (RFC 2365). Dieser Bereich ist für den internen Gebrauch in Organisationen reserviert und wird nicht ins Internet geroutet – ideal für abgeschlossene Broadcast-Produktionsnetzwerke."
  },
  {
    id: 57,
    category: "SMPTE ST 2110",
    difficulty: "hard",
    question: "Berechnen Sie die Audio-Payload eines ST 2110-30 Class C Pakets: 8 Kanäle, 48 kHz, 24 Bit. Wie groß ist das vollständige IP-Paket?",
    options: [
      "Payload 576 B → Paket 630 B",
      "Payload 1.152 B → Paket 1.206 B",
      "Payload 2.304 B → Paket 2.358 B",
      "Payload 1.024 B → Paket 1.078 B"
    ],
    correct: 1,
    explanation: "Class C = 1 ms Paketabstand. Samples pro Kanal: 48 kHz × 1 ms = 48 Samples. Bytes/Sample: 24 Bit = 3 Bytes. Payload: 48 × 3 × 8 Kanäle = 1.152 Bytes. Overhead: RTP 12 B + UDP 8 B + IPv4 20 B + Ethernet 14 B = 54 B. Gesamtpaket: 1.152 + 54 = 1.206 Bytes."
  },
  {
    id: 58,
    category: "SMPTE ST 2110",
    difficulty: "medium",
    question: "Was ist der Unterschied zwischen ST 2110-30 Class A und Class C in Bezug auf Paketabstand?",
    options: [
      "Class A = 1 ms, Class C = 125 µs",
      "Class A = 125 µs (Ultra Low Latency), Class C = 1 ms (Standard Broadcast)",
      "Beide haben denselben Paketabstand, unterscheiden sich nur in der Auflösung",
      "Class A = 10 ms, Class C = 40 ms"
    ],
    correct: 1,
    explanation: "Class A sendet Pakete alle 125 µs (6 Samples @ 48 kHz pro Paket) – sehr geringe Latenz, aber viel Overhead durch viele kleine Pakete. Class C sendet Pakete alle 1 ms (48 Samples @ 48 kHz pro Paket) – Standard für Broadcast-Produktionen mit akzeptabler Latenz und effizienter Paketnutzung."
  },

  // ───────────── NETZWERK / ALLGEMEIN ────────────────────

  {
    id: 51,
    category: "Netzwerk",
    difficulty: "medium",
    question: "Was ist MPLS?",
    options: [
      "Ein Streaming-Protokoll für IP-Video",
      "Multiprotocol Label Switching – ein Weiterleitungsmechanismus, der Pakete anhand kurzer Labels statt IP-Adressen weiterleitet",
      "Eine Verschlüsselungsmethode für Netzwerke",
      "Ein Komprimierungsverfahren für Datenpakete"
    ],
    correct: 1,
    explanation: "MPLS (Multiprotocol Label Switching) fügt Paketen einen kurzen Label-Header hinzu. Router (LSR – Label Switch Router) leiten Pakete anhand dieser Labels weiter, ohne die IP-Adresse zu analysieren. Vorteile: schnelle Weiterleitung, QoS-Unterstützung, Grundlage für VPNs und Traffic Engineering. Wichtig für TV-Übertragungsnetzwerke."
  },
  {
    id: 52,
    category: "Netzwerk",
    difficulty: "easy",
    question: "Was machen die Befehle ping und tracert/traceroute?",
    options: [
      "Ping = Verbindungstest zum Zielhost (Latenz, Paketverlust); tracert = zeigt den Weg der Pakete durch das Netzwerk (alle Hops/Router)",
      "Ping = zeigt alle Netzwerkgeräte; tracert = misst die Downloadgeschwindigkeit",
      "Beide messen die DNS-Auflösungszeit",
      "Ping = prüft Firewall-Regeln; tracert = zeigt offene Ports"
    ],
    correct: 0,
    explanation: "ping sendet ICMP-Echo-Anfragen an eine Zieladresse und misst Latenz und Paketverlust. tracert/traceroute zeigt jeden Router (Hop) auf dem Weg zum Ziel mit den jeweiligen Latenzen – nützlich zur Fehlerdiagnose bei Netzwerkproblemen."
  },
  {
    id: 53,
    category: "Netzwerk",
    difficulty: "medium",
    question: "Was macht ein SAW/MCR/HSR bei einem Fernsehsender?",
    options: [
      "SAW = Signalaufzeichnung, MCR = Master Control Room (zentrale Steuerung aller Ausgangssignale), HSR = Hochspannungsraum",
      "Alle drei sind Kamerasysteme",
      "SAW = Satellitenanlage, MCR = Medienspeicher, HSR = Hochfrequenzraum",
      "Alle drei sind Protokolle für IP-Übertragung"
    ],
    correct: 0,
    explanation: "SAW (Sendeanlagenwarum/Schaltwarte), MCR (Master Control Room) – die zentrale Stelle, von der alle Ausgangssignale des Senders gesteuert und überwacht werden (Programmschalter, Grafik, Ton). HSR (Haupt-Sende-Raum/Schaltraum) – der Raum mit der Sendertechnik. Im MCR läuft alles zusammen, bevor es zum Sender/CDN/Satelliten geht."
  }
];

// ── Hilfsfunktionen ──────────────────────────────────────

function getCategories() {
  return [...new Set(QUESTIONS.map(q => q.category))].sort();
}

function getQuestionsByCategory(cat) {
  return cat === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.category === cat);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getScore(correct, total) {
  const pct = Math.round((correct / total) * 100);
  if (pct >= 90) return { grade: '1,0 – Sehr gut', color: '#16a34a', emoji: '🏆' };
  if (pct >= 80) return { grade: '2,0 – Gut', color: '#2563eb', emoji: '🎉' };
  if (pct >= 70) return { grade: '3,0 – Befriedigend', color: '#0891b2', emoji: '👍' };
  if (pct >= 60) return { grade: '4,0 – Ausreichend', color: '#d97706', emoji: '😊' };
  return { grade: 'Nicht bestanden', color: '#dc2626', emoji: '📚' };
}
