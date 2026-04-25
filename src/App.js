import React, { useState } from "react";

export default function App() {
  const [project, setProject] = useState("Arbejdsskadesag STARK");
  const [phase, setPhase] = useState("Aktiv sagsopbygning");
  const [oldRole, setOldRole] = useState("V2 Strateg");
  const [newRole, setNewRole] = useState("V2 Strateg");
  const [reason, setReason] = useState("Chatten er blevet lang og mudret");
  const [outputType, setOutputType] = useState("Alt");
  const [output, setOutput] = useState("");

  const roles = ["MASTER", "V1 Jurist", "V2 Strateg", "V3 Dokument", "V4 Møde", "V5 Økonomi"];

  const [rules, setRules] = useState([
    "MASTER er autoritativ",
    "Ingen antagelser",
    "Krydstjek mod MASTER",
    "Ingen analyse i MASTER",
    "Fakta, analyse, strategi og dokument skal holdes adskilt",
    "Marker manglende dokumentation tydeligt",
  ]);

  const [focus, setFocus] = useState([
    "Status",
    "Beslutninger",
    "Risici",
    "Næste skridt",
    "MASTER-opdatering",
  ]);

  const [appendices, setAppendices] = useState([
    "BILAG 1 – Grundoplysninger",
    "BILAG 2 – Arbejdsforhold / ansættelse",
    "BILAG 3 – Tidslinje",
    "BILAG 4 – Medicinsk dokumentation",
    "BILAG 5 – Arbejdsgiver / arbejdsplads",
    "BILAG 6 – Arbejdsmiljø / Arbejdstilsynet",
    "BILAG 7 – AES",
    "BILAG 8 – Fagforening / juridisk bistand",
    "BILAG 9 – Økonomi / sygefravær / timer",
    "BILAG 10 – Korrespondance",
    "BILAG 11 – Mødereferater / lyd / transskription",
    "BILAG 12 – Øvrigt",
  ]);

  const toggleItem = (item, list, setList) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const makeList = (items) => items.map((x) => "- " + x).join("\n");

  const copyOutput = async () => {
    await navigator.clipboard.writeText(output);
    alert("Kopieret til clipboard");
  };

  const generate = () => {
    const rulesText = makeList(rules);
    const focusText = makeList(focus);
    const appendixText = makeList(appendices);

    const master = `
=== MASTER OPSTART ===

MASTER TIDSLINJE – ${project}

Fase:
${phase}

Formål:
Denne chat er autoritativ faktabase, kronologisk tidslinje, dokumentregister og opfølgningslog.

Regler:
${rulesText}

Bilagsstruktur:
${appendixText}

Referencekoder:
- MASTER-ID: M-0001
- Hændelse: H-0001
- Bilag: B3-0001
- Juridisk analysepunkt: JUR-0001
- Strategipunkt: STR-0001
- Dokumentoutput: DOK-0001

Forbudt i MASTER:
- Analyse
- Fortolkning
- Strategi
- Konklusioner

Standardpost:
Dato:
Kategori:
Hændelse:
Kilde/bilag/reference:
Note:
`;

    const handover = `
=== HANDOVER ===

Projekt:
${project}

Fase:
${phase}

Gammel rolle:
${oldRole}

Ny rolle:
${newRole}

Årsag:
${reason}

Fokus:
${focusText}

Regler der skal føres med:
${rulesText}

Bilag/referencer:
${appendixText}

Opgave:
Lav en kort, præcis og struktureret overlevering til ny chat.

Medtag:
1. Status
2. Afklarede beslutninger
3. Risici
4. Åbne spørgsmål
5. Næste skridt
6. Punkter der skal kontrolleres i MASTER
7. Manglende bilag
`;

    const newChat = `
=== NY CHAT FRA GAMMEL CHAT ===

Denne chat er fortsættelse af projektet:
${project}

Du overtager rollen som:
${newRole}

Fase:
${phase}

Grundlag:
Læs handover som overgangsgrundlag.
MASTER er autoritativ faktakilde.

Regler:
${rulesText}

Bilag/referencer:
${appendixText}

Instruks:
1. Bekræft din rolle
2. Bekræft at du ikke må opfinde fakta
3. Bekræft at MASTER styrer faktagrundlaget
4. Marker manglende bilag som MANGLENDE BILAG
5. Marker nye faktapunkter som MASTER-OPDATERING FORESLÅET
6. Fortsæt uden at genåbne gamle sidespor

Start med:
Opsummér kort hvad du har overtaget, og angiv næste bedste handling.
`;

    const refresh = `
=== REFRESH ===

Projekt:
${project}

Fase:
${phase}

Du skal nu genindlæse din rolle, projektets regler og aktuelle datagrundlag.

Regler:
${rulesText}

Bilag/referencer:
${appendixText}

Gør følgende:
1. Bekræft din rolle
2. Bekræft at MASTER er autoritativ
3. Ignorér tidligere ustruktureret dialog
4. Fortsæt kun ud fra gældende system
5. Marker usikkerhed tydeligt
`;

    const blocks = {
      Alt: `${master}\n\n${handover}\n\n${newChat}\n\n${refresh}`,
      "MASTER": master,
      "Handover": handover,
      "Ny chat": newChat,
      "Refresh": refresh,
    };

    setOutput(blocks[outputType]);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>MasterFlow V3</h1>
        <p style={styles.muted}>Projektstyring for seriøs ChatGPT-brug</p>

        <label>Projekt</label>
        <input style={styles.input} value={project} onChange={(e) => setProject(e.target.value)} />

        <label>Fase</label>
        <select style={styles.input} value={phase} onChange={(e) => setPhase(e.target.value)}>
          <option>Opstart</option>
          <option>Aktiv sagsopbygning</option>
          <option>Dokumentation</option>
          <option>Møde</option>
          <option>Indsigelse/klage</option>
          <option>Afslutning</option>
        </select>

        <label>Output</label>
        <select style={styles.input} value={outputType} onChange={(e) => setOutputType(e.target.value)}>
          <option>Alt</option>
          <option>MASTER</option>
          <option>Handover</option>
          <option>Ny chat</option>
          <option>Refresh</option>
        </select>

        <h3>Transition</h3>

        <label>Gammel rolle</label>
        <select style={styles.input} value={oldRole} onChange={(e) => setOldRole(e.target.value)}>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>

        <label>Ny rolle</label>
        <select style={styles.input} value={newRole} onChange={(e) => setNewRole(e.target.value)}>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>

        <label>Årsag</label>
        <input style={styles.input} value={reason} onChange={(e) => setReason(e.target.value)} />

        <h3>Fokus</h3>
        {["Status", "Beslutninger", "Risici", "Åbne spørgsmål", "Næste skridt", "MASTER-opdatering", "Manglende bilag"].map((f) => (
          <label key={f} style={styles.check}>
            <input type="checkbox" checked={focus.includes(f)} onChange={() => toggleItem(f, focus, setFocus)} />
            {f}
          </label>
        ))}

        <h3>Pro-regler</h3>
        {[
          "MASTER er autoritativ",
          "Ingen antagelser",
          "Krydstjek mod MASTER",
          "Ingen analyse i MASTER",
          "Fakta, analyse, strategi og dokument skal holdes adskilt",
          "Marker manglende dokumentation tydeligt",
          "Marker usikkerhed tydeligt",
          "Officielle tekster skal være neutrale og myndighedsegnede",
        ].map((r) => (
          <label key={r} style={styles.check}>
            <input type="checkbox" checked={rules.includes(r)} onChange={() => toggleItem(r, rules, setRules)} />
            {r}
          </label>
        ))}

        <button style={styles.button} onClick={generate}>Generér</button>

        {output && (
          <>
            <button style={styles.secondaryButton} onClick={copyOutput}>Kopiér output</button>
            <pre style={styles.output}>{output}</pre>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#eef2f7",
    padding: 16,
    fontFamily: "Arial, sans-serif",
  },
  card: {
    maxWidth: 820,
    margin: "0 auto",
    background: "white",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  muted: {
    color: "#667085",
  },
  input: {
    width: "100%",
    padding: 12,
    margin: "6px 0 14px 0",
    borderRadius: 12,
    border: "1px solid #cbd5e1",
    fontSize: 16,
  },
  check: {
    display: "block",
    marginBottom: 8,
    fontSize: 15,
  },
  button: {
    width: "100%",
    padding: 14,
    marginTop: 16,
    borderRadius: 12,
    border: "none",
    background: "#1e3a8a",
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  secondaryButton: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    borderRadius: 12,
    border: "1px solid #1e3a8a",
    background: "white",
    color: "#1e3a8a",
    fontSize: 16,
    fontWeight: "bold",
  },
  output: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    background: "#0f172a",
    color: "#e5e7eb",
    whiteSpace: "pre-wrap",
    fontSize: 13,
    overflowX: "auto",
  },
};