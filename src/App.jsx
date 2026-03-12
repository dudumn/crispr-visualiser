import { useState, useMemo } from "react";

const CRISPR_DB = [
  {
    id: "HBB-E6V",
    name: "HBB Sickle Cell Mutation",
    sequence: "GTGCACCTGACTCCTGAGGAG",
    mutant:   "GTGCACCTGACTCCTGTGGAG",
    condition: "Sickle Cell Disease",
    gene: "HBB (Beta-globin)",
    chromosome: "Chr 11p15.4",
    severity: "high",
    description: "A single nucleotide substitution (GAG→GTG) causes glutamic acid to be replaced by valine in the Beta-globin chain. This causes hemoglobin to polymerize under low oxygen, deforming red blood cells into a sickle shape.",
    replacement: "GTGCACCTGACTCCTGAGGAG",
    replacementEffect: "Restores normal Beta-globin production. CRISPR-Cas9 correction has shown >80% efficiency in clinical trials (CLIMB-111). Treated patients show near-normal hemoglobin levels.",
    guideRNA: "5'-GTGCACCTGACTCCTGTGGAG-3'",
    casType: "Cas9",
    color: "#ff4d4d",
    bgColor: "rgba(255,77,77,0.12)",
    borderColor: "rgba(255,77,77,0.4)"
  },
  {
    id: "CFTR-DF508",
    name: "CFTR ΔF508 Deletion",
    sequence: "ATCATCTTTGGTGTTTCC",
    mutant:   "ATCATC---GGTGTTTCC",
    condition: "Cystic Fibrosis",
    gene: "CFTR",
    chromosome: "Chr 7q31.2",
    severity: "high",
    description: "A 3-base-pair deletion removes phenylalanine at position 508 of the CFTR protein, causing it to misfold and be degraded before reaching the cell surface. Present in ~70% of CF patients worldwide.",
    replacement: "ATCATCTTTGGTGTTTCC",
    replacementEffect: "Restoring the deleted TTT codon rescues protein folding. Combined with pharmacological chaperones, CRISPR correction in bronchial organoids has restored ~50% of normal chloride channel function.",
    guideRNA: "5'-ATCATCTTTGGTGTTTCCTAT-3'",
    casType: "Cas9 + HDR template",
    color: "#ff9500",
    bgColor: "rgba(255,149,0,0.12)",
    borderColor: "rgba(255,149,0,0.4)"
  },
  {
    id: "BRCA1-5382",
    name: "BRCA1 5382insC",
    sequence: "GATAAGTTTTGAAAGCAAAG",
    mutant:   "GATAAGTTTTGAAAGCAAAGC",
    condition: "Hereditary Breast & Ovarian Cancer",
    gene: "BRCA1",
    chromosome: "Chr 17q21.31",
    severity: "high",
    description: "An insertion of a cytosine at position 5382 creates a frameshift mutation that truncates the BRCA1 protein, eliminating its DNA repair function. Common Ashkenazi Jewish founder mutation (~1 in 40 prevalence).",
    replacement: "GATAAGTTTTGAAAGCAAAG",
    replacementEffect: "Removing the extra cytosine restores the reading frame and BRCA1's homologous recombination function. In vitro CRISPR correction restored normal DNA damage response in patient-derived iPSCs.",
    guideRNA: "5'-GATAAGTTTTGAAAGCAAAGC-3'",
    casType: "Cas9",
    color: "#bf5af2",
    bgColor: "rgba(191,90,242,0.12)",
    borderColor: "rgba(191,90,242,0.4)"
  },
  {
    id: "DMD-EXON51",
    name: "DMD Exon 51 Skip Target",
    sequence: "AAACATGGAAGCTGCAGTTC",
    mutant:   "AAACATGGAAGCTGCAGTTC",
    condition: "Duchenne Muscular Dystrophy",
    gene: "DMD (Dystrophin)",
    chromosome: "Chr Xp21.2",
    severity: "high",
    description: "Deletions disrupting the DMD reading frame prevent dystrophin production, causing progressive muscle degeneration. Exon 51 skipping can restore the reading frame for ~13% of all DMD mutations.",
    replacement: "AAACATGGAAGCTGCAGTTC [exon skip]",
    replacementEffect: "CRISPR-induced exon 51 skipping restores a truncated but functional dystrophin (Becker-like phenotype). Demonstrated in patient myotubes and dystrophic dog models with significant muscle function recovery.",
    guideRNA: "5'-AAACATGGAAGCTGCAGTTC-3'",
    casType: "Cas9 (dual guide)",
    color: "#30d158",
    bgColor: "rgba(48,209,88,0.12)",
    borderColor: "rgba(48,209,88,0.4)"
  },
  {
    id: "PCSK9-LOF",
    name: "PCSK9 Cardiovascular Target",
    sequence: "CTCAGAGCAGCGGGTGGACT",
    mutant:   "CTCAGAGCAGCGGGTGGACT",
    condition: "Familial Hypercholesterolemia",
    gene: "PCSK9",
    chromosome: "Chr 1p32.3",
    severity: "medium",
    description: "PCSK9 degrades LDL receptors, reducing cholesterol clearance. Gain-of-function mutations cause severely elevated LDL and early cardiovascular disease. CRISPR disruption mimics natural protective loss-of-function variants.",
    replacement: "Targeted disruption (NHEJ)",
    replacementEffect: "CRISPR knockdown of PCSK9 in the liver reduces LDL cholesterol by 40–60% in primate models. A single in vivo treatment may provide lifetime cholesterol control, unlike daily statin therapy.",
    guideRNA: "5'-CTCAGAGCAGCGGGTGGACT-3'",
    casType: "Cas9 (LNP delivery)",
    color: "#0af",
    bgColor: "rgba(0,170,255,0.12)",
    borderColor: "rgba(0,170,255,0.4)"
  },
  {
    id: "HTT-CAG",
    name: "HTT CAG Repeat Expansion",
    sequence: "CAGCAGCAGCAGCAGCAGCAGCAGCAGCAG",
    mutant:   "CAGCAGCAGCAGCAGCAGCAGCAGCAGCAG",
    condition: "Huntington's Disease",
    gene: "HTT (Huntingtin)",
    chromosome: "Chr 4p16.3",
    severity: "high",
    description: "Expansion of a CAG trinucleotide repeat beyond 36 copies in the HTT gene produces a mutant huntingtin protein with an abnormally long polyglutamine tract. This causes toxic protein aggregation and progressive neuronal death in the striatum and cortex. Fully penetrant above 40 repeats.",
    replacement: "Targeted repeat contraction (NHEJ/HDR)",
    replacementEffect: "CRISPR excision of the expanded CAG repeat region has been demonstrated in patient iPSC-derived neurons, reducing huntingtin aggregation. Allele-specific guides targeting SNPs linked to the mutant allele allow selective silencing without affecting the healthy copy.",
    guideRNA: "5'-CAGCAGCAGCAGCAGCAGCAGCAGCAGCAG-3'",
    casType: "Cas9 (allele-specific)",
    color: "#ff6b9d",
    bgColor: "rgba(255,107,157,0.12)",
    borderColor: "rgba(255,107,157,0.4)"
  },
  {
    id: "APOE4",
    name: "APOE ε4 Alzheimer's Variant",
    sequence: "CGCGATGCCGATGACCTGCA",
    mutant:   "CGCGATGCCGATGACCTGCG",
    condition: "Alzheimer's Disease (Late-onset)",
    gene: "APOE",
    chromosome: "Chr 19q13.32",
    severity: "medium",
    description: "The APOE ε4 allele (Arg112, Arg158) is the strongest genetic risk factor for late-onset Alzheimer's, increasing risk 3–4× for one copy and 8–12× for two copies. It impairs amyloid-Beta clearance and promotes tau pathology compared to the protective ε2 allele.",
    replacement: "CGCGATGCCGATGACCTGCA",
    replacementEffect: "Base editing (ABE8e) can convert the APOE4 Arg112 codon back to Cys112 (APOE3/ε3-like), reducing amyloid burden in humanised mouse models by ~30%. No double-strand break required, minimising off-target risk.",
    guideRNA: "5'-CGCGATGCCGATGACCTGCG-3'",
    casType: "ABE8e Base Editor",
    color: "#ffd60a",
    bgColor: "rgba(255,214,10,0.12)",
    borderColor: "rgba(255,214,10,0.4)"
  },
  {
    id: "TP53-R175H",
    name: "TP53 R175H Hotspot",
    sequence: "CATGAGCGCTGCTCAGATAG",
    mutant:   "CATGAGCGTTGCTCAGATAG",
    condition: "Multiple Cancers (Li-Fraumeni Syndrome)",
    gene: "TP53 (p53 tumour suppressor)",
    chromosome: "Chr 17p13.1",
    severity: "high",
    description: "R175H is the most common TP53 gain-of-function hotspot mutation, found in breast, lung, colorectal, and ovarian cancers. A CGT→CAT transversion changes Arg175 to His, destabilising the p53 DNA-binding domain and converting p53 from a tumour suppressor into an oncogenic driver.",
    replacement: "CATGAGCGCTGCTCAGATAG",
    replacementEffect: "Prime editing (PE3) has been used to correct R175H back to wild-type p53 in cancer cell lines, restoring apoptotic signalling and cell-cycle arrest. Corrected cells showed re-sensitisation to chemotherapy agents in vitro.",
    guideRNA: "5'-CATGAGCGTTGCTCAGATAG-3'",
    casType: "PE3 Prime Editor",
    color: "#ff3b30",
    bgColor: "rgba(255,59,48,0.12)",
    borderColor: "rgba(255,59,48,0.4)"
  },
  {
    id: "HEXA-TAY",
    name: "HEXA 4-bp Insertion (Tay-Sachs)",
    sequence: "ATGACAAGATGCCATTGTCC",
    mutant:   "ATGACAAGATGCCATTGTCCTATC",
    condition: "Tay-Sachs Disease",
    gene: "HEXA (Hex-A α-subunit)",
    chromosome: "Chr 15q23",
    severity: "high",
    description: "A 4-bp insertion (TATC) at exon 11 of HEXA causes a frameshift that abolishes hexosaminidase A activity. Without this enzyme, GM2 ganglioside accumulates in lysosomes of neurons, causing progressive neurodegeneration. Typically fatal by age 4 in the infantile form. Carrier rate ~1 in 30 in Ashkenazi Jewish populations.",
    replacement: "ATGACAAGATGCCATTGTCC",
    replacementEffect: "CRISPR-Cas9 with an HDR template can remove the 4-bp insertion and restore the reading frame. Correction in patient-derived fibroblasts has restored ~15–20% of wild-type HexA activity — sufficient to prevent ganglioside accumulation, as even 10% activity is clinically protective.",
    guideRNA: "5'-ATGACAAGATGCCATTGTCCTATC-3'",
    casType: "Cas9 + HDR template",
    color: "#64d2ff",
    bgColor: "rgba(100,210,255,0.12)",
    borderColor: "rgba(100,210,255,0.4)"
  }
];

const DEMO_SEQUENCE =
  "AGCTGATCGATCGTGCACCTGACTCCTGTGGAGAAGATCGATCATCATCTTTGGTGTTTCCTGATCGATCGATAAGTTTTGAAAGCAAAGCTGATCGAAACATGGAAGCTGCAGTTCGATCGCTCAGAGCAGCGGGTGGACTGATCGCAGCAGCAGCAGCAGCAGCAGCAGCAGCAGGATCGCGCGATGCCGATGACCTGCGGATCGCATGAGCGTTGCTCAGATAGATCGATCGATGACAAGATGCCATTGTCCTATCGATCG";

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 };

function highlightSequence(seq, matches) {
  if (!matches.length) return [{ text: seq, match: null }];
  const events = [];
  for (const m of matches) {
    events.push({ pos: m.start, open: true, match: m });
    events.push({ pos: m.end, open: false, match: m });
  }
  events.sort((a, b) => a.pos - b.pos || (a.open ? 1 : -1));

  const segments = [];
  let cursor = 0;
  const stack = [];
  for (const ev of events) {
    if (ev.pos > cursor) {
      segments.push({ text: seq.slice(cursor, ev.pos), match: stack[stack.length - 1] || null });
      cursor = ev.pos;
    }
    if (ev.open) stack.push(ev.match);
    else stack.splice(stack.lastIndexOf(ev.match), 1);
  }
  if (cursor < seq.length) segments.push({ text: seq.slice(cursor), match: null });
  return segments;
}

export default function CRISPRVisualizer() {
  const [input, setInput] = useState(DEMO_SEQUENCE);
  const [selected, setSelected] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [tab, setTab] = useState("details");

  const sequence = input.toUpperCase().replace(/[^ATGC]/g, "");

  const matches = useMemo(() => {
    const found = [];
    for (const entry of CRISPR_DB) {
      const searchSeq = entry.mutant.replace(/-/g, "");
      let idx = sequence.indexOf(searchSeq);
      while (idx !== -1) {
        found.push({ ...entry, start: idx, end: idx + searchSeq.length });
        idx = sequence.indexOf(searchSeq, idx + 1);
      }
    }
    return found.sort((a, b) => a.start - b.start);
  }, [sequence]);

  const segments = useMemo(() => highlightSequence(sequence, matches), [sequence, matches]);

  const uniqueMatches = useMemo(() => {
    const seen = new Set();
    return matches.filter(m => { if (seen.has(m.id)) return false; seen.add(m.id); return true; });
  }, [matches]);

  const activeMatch = selected || (hoveredId && uniqueMatches.find(m => m.id === hoveredId)) || null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c10",
      color: "#c8d8e8",
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #1e3a4a; border-radius: 3px; }
        .seq-char { transition: background 0.1s; }
        .match-badge:hover { opacity: 1 !important; transform: translateX(3px); }
        .tab-btn { transition: all 0.2s; }
        .tab-btn:hover { background: rgba(255,255,255,0.05) !important; }
        textarea:focus { outline: none; border-color: #0af !important; }
        @keyframes pulse-border { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .card-in { animation: fadeIn 0.3s ease; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a2a35", padding: "16px 28px", display: "flex", alignItems: "center", gap: 20, background: "rgba(0,170,255,0.03)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="#0af" strokeWidth="1.5" opacity="0.3"/>
            <path d="M8 10 Q16 6 24 10 Q16 14 8 10Z" fill="#0af" opacity="0.7"/>
            <path d="M8 22 Q16 18 24 22 Q16 26 8 22Z" fill="#0af" opacity="0.7"/>
            <line x1="16" y1="10" x2="16" y2="22" stroke="#0af" strokeWidth="1.5" opacity="0.5"/>
            <circle cx="16" cy="16" r="2" fill="#0af"/>
          </svg>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px", lineHeight: 1 }}>CRISPR<span style={{ color: "#0af" }}>viz</span></div>
            <div style={{ fontSize: 9, color: "#4a7a90", letterSpacing: "2px", textTransform: "uppercase", marginTop: 2 }}>Genomic Sequence Analyzer</div>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16, fontSize: 11, color: "#4a7a90" }}>
          <span>DB: <span style={{ color: "#0af" }}>{CRISPR_DB.length}</span> entries</span>
          <span>Matches: <span style={{ color: matches.length > 0 ? "#ff4d4d" : "#30d158" }}>{uniqueMatches.length}</span></span>
          <span>Seq length: <span style={{ color: "#c8d8e8" }}>{sequence.length} bp</span></span>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }}>

        {/* Left panel */}
        <div style={{ width: 260, borderRight: "1px solid #1a2a35", display: "flex", flexDirection: "column", background: "#060a0e" }}>
          <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #1a2a35" }}>
            <div style={{ fontSize: 9, letterSpacing: "2px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 8 }}>// Known Mutations DB</div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
            {CRISPR_DB.map(entry => {
              const isFound = uniqueMatches.some(m => m.id === entry.id);
              const isActive = activeMatch?.id === entry.id;
              return (
                <div
                  key={entry.id}
                  className="match-badge"
                  onClick={() => setSelected(isFound ? uniqueMatches.find(m => m.id === entry.id) : null)}
                  style={{
                    padding: "10px 16px",
                    cursor: isFound ? "pointer" : "default",
                    background: isActive ? entry.bgColor : "transparent",
                    borderLeft: `3px solid ${isActive ? entry.color : isFound ? entry.color + "80" : "#1a2a35"}`,
                    marginBottom: 2,
                    opacity: isFound ? 1 : 0.35,
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: isFound ? entry.color : "#2a3a4a", flexShrink: 0 }} />
                    <div style={{ fontSize: 10, fontWeight: 600, color: isFound ? entry.color : "#4a7a90", letterSpacing: "0.5px" }}>{entry.id}</div>
                  </div>
                  <div style={{ fontSize: 11, color: isFound ? "#c8d8e8" : "#4a7a90", lineHeight: 1.3 }}>{entry.condition}</div>
                  <div style={{ fontSize: 9, color: "#4a7a90", marginTop: 3 }}>{entry.gene}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Input */}
          <div style={{ padding: "16px 20px 12px", borderBottom: "1px solid #1a2a35" }}>
            <div style={{ fontSize: 9, letterSpacing: "2px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 8 }}>// Input Sequence (A/T/G/C)</div>
            <textarea
              value={input}
              onChange={e => { setInput(e.target.value); setSelected(null); }}
              placeholder="Paste DNA sequence here... e.g. ATGCGATCGATCG..."
              style={{
                width: "100%", height: 80, background: "#0d1520",
                border: "1px solid #1a2a35", borderRadius: 6,
                color: "#7a9ab0", fontSize: 11, padding: "10px 12px",
                resize: "none", letterSpacing: "1px", lineHeight: 1.6,
                fontFamily: "inherit"
              }}
            />
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button
                onClick={() => setInput(DEMO_SEQUENCE)}
                style={{ fontSize: 10, padding: "5px 12px", background: "rgba(0,170,255,0.1)", border: "1px solid rgba(0,170,255,0.3)", borderRadius: 4, color: "#0af", cursor: "pointer", letterSpacing: "0.5px" }}
              >Load Demo Sequence</button>
              <button
                onClick={() => { setInput(""); setSelected(null); }}
                style={{ fontSize: 10, padding: "5px 12px", background: "transparent", border: "1px solid #1a2a35", borderRadius: 4, color: "#4a7a90", cursor: "pointer" }}
              >Clear</button>
              {uniqueMatches.length > 0 && (
                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "#ff4d4d" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4d4d", animation: "pulse-border 1.5s infinite" }} />
                  {uniqueMatches.length} mutation{uniqueMatches.length > 1 ? "s" : ""} detected
                </div>
              )}
            </div>
          </div>

          {/* Sequence display */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
            <div style={{ fontSize: 9, letterSpacing: "2px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 12 }}>// Annotated Sequence</div>
            {sequence.length === 0 ? (
              <div style={{ color: "#2a3a4a", fontSize: 13, marginTop: 40, textAlign: "center" }}>Paste a sequence above to begin analysis</div>
            ) : (
              <div style={{ fontSize: 12, lineHeight: 2.2, letterSpacing: "1.5px", wordBreak: "break-all" }}>
                {segments.map((seg, i) => {
                  if (!seg.match) {
                    return <span key={i} style={{ color: "#2a4a5a" }}>{seg.text}</span>;
                  }
                  const m = seg.match;
                  const isActive = activeMatch?.id === m.id;
                  return (
                    <span
                      key={i}
                      onClick={() => setSelected(uniqueMatches.find(u => u.id === m.id))}
                      onMouseEnter={() => setHoveredId(m.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      title={m.name}
                      style={{
                        background: isActive ? m.bgColor.replace("0.12", "0.25") : m.bgColor,
                        color: m.color,
                        borderRadius: 3,
                        padding: "1px 0",
                        borderBottom: `2px solid ${m.color}`,
                        cursor: "pointer",
                        fontWeight: 600,
                        transition: "background 0.15s",
                        position: "relative",
                      }}
                    >{seg.text}</span>
                  );
                })}
              </div>
            )}

            {/* Legend */}
            {uniqueMatches.length > 0 && (
              <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 10 }}>
                {uniqueMatches.map(m => (
                  <div
                    key={m.id}
                    onClick={() => setSelected(m)}
                    style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", background: m.bgColor, border: `1px solid ${m.borderColor}`, borderRadius: 20, cursor: "pointer", fontSize: 10 }}
                  >
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.color }} />
                    <span style={{ color: m.color }}>{m.id}</span>
                    <span style={{ color: "#4a7a90" }}>·</span>
                    <span style={{ color: "#7a9ab0" }}>{m.condition}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right panel - details */}
        <div style={{ width: 340, borderLeft: "1px solid #1a2a35", display: "flex", flexDirection: "column", background: "#060a0e" }}>
          {!activeMatch ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#2a3a4a", padding: 30, textAlign: "center" }}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 16, opacity: 0.4 }}>
                <circle cx="24" cy="24" r="23" stroke="#2a3a4a" strokeWidth="1.5"/>
                <path d="M14 18 Q24 12 34 18 Q24 24 14 18Z" fill="#2a3a4a"/>
                <path d="M14 30 Q24 24 34 30 Q24 36 14 30Z" fill="#2a3a4a"/>
                <line x1="24" y1="18" x2="24" y2="30" stroke="#2a3a4a" strokeWidth="1.5"/>
              </svg>
              <div style={{ fontSize: 12, lineHeight: 1.7 }}>Click a highlighted sequence<br/>or a mutation in the sidebar<br/>to view details</div>
            </div>
          ) : (
            <div className="card-in" style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
              {/* Header */}
              <div style={{ marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${activeMatch.borderColor}` }}>
                <div style={{ fontSize: 9, letterSpacing: "2px", color: activeMatch.color, textTransform: "uppercase", marginBottom: 6 }}>// Mutation Detected</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 4 }}>{activeMatch.name}</div>
                <div style={{ fontSize: 11, color: "#7a9ab0" }}>{activeMatch.condition}</div>
              </div>

              {/* Tabs */}
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {["details", "crispr", "sequence"].map(t => (
                  <button
                    key={t}
                    className="tab-btn"
                    onClick={() => setTab(t)}
                    style={{
                      fontSize: 9, padding: "5px 10px", borderRadius: 4, cursor: "pointer",
                      background: tab === t ? activeMatch.bgColor : "transparent",
                      border: `1px solid ${tab === t ? activeMatch.borderColor : "#1a2a35"}`,
                      color: tab === t ? activeMatch.color : "#4a7a90",
                      letterSpacing: "1px", textTransform: "uppercase"
                    }}
                  >{t}</button>
                ))}
              </div>

              {tab === "details" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <InfoRow label="Gene" value={activeMatch.gene} color={activeMatch.color} />
                  <InfoRow label="Location" value={activeMatch.chromosome} />
                  <InfoRow label="Severity" value={activeMatch.severity.toUpperCase()} color={activeMatch.color} />
                  <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 8 }}>Description</div>
                    <div style={{ fontSize: 11, color: "#8aabb8", lineHeight: 1.7 }}>{activeMatch.description}</div>
                  </div>
                </div>
              )}

              {tab === "crispr" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <InfoRow label="Cas Type" value={activeMatch.casType} color={activeMatch.color} />
                  <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 8 }}>Guide RNA</div>
                    <div style={{ fontSize: 10, color: activeMatch.color, letterSpacing: "1px", wordBreak: "break-all" }}>{activeMatch.guideRNA}</div>
                  </div>
                  <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 8 }}>Correction Strategy</div>
                    <div style={{ fontSize: 10, color: "#30d158", letterSpacing: "0.5px", marginBottom: 8, wordBreak: "break-all" }}>{activeMatch.replacement}</div>
                    <div style={{ fontSize: 11, color: "#8aabb8", lineHeight: 1.7 }}>{activeMatch.replacementEffect}</div>
                  </div>
                </div>
              )}

              {tab === "sequence" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#ff4d4d", textTransform: "uppercase", marginBottom: 8 }}>Mutant Sequence</div>
                    <div style={{ fontSize: 11, color: "#ff4d4d", letterSpacing: "2px", wordBreak: "break-all", lineHeight: 1.8 }}>{activeMatch.mutant}</div>
                  </div>
                  <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#30d158", textTransform: "uppercase", marginBottom: 8 }}>Corrected Sequence</div>
                    <div style={{ fontSize: 11, color: "#30d158", letterSpacing: "2px", wordBreak: "break-all", lineHeight: 1.8 }}>{activeMatch.replacement}</div>
                  </div>
                  <SequenceDiff mutant={activeMatch.mutant} normal={activeMatch.replacement} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, color }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11 }}>
      <span style={{ color: "#4a7a90", letterSpacing: "0.5px" }}>{label}</span>
      <span style={{ color: color || "#c8d8e8", fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function SequenceDiff({ mutant, normal }) {
  const a = mutant.replace(/-/g, "");
  const b = normal.replace(/-/g, "");
  const len = Math.max(a.length, b.length);
  return (
    <div style={{ background: "#0d1520", border: "1px solid #1a2a35", borderRadius: 6, padding: "12px 14px" }}>
      <div style={{ fontSize: 9, letterSpacing: "1.5px", color: "#4a7a90", textTransform: "uppercase", marginBottom: 10 }}>Diff View</div>
      <div style={{ fontSize: 11, letterSpacing: "2px", lineHeight: 2.2 }}>
        {Array.from({ length: len }, (_, i) => {
          const ca = a[i] || "—", cb = b[i] || "—";
          const same = ca === cb;
          return (
            <span key={i} style={{ color: same ? "#2a4a5a" : "#ff4d4d", fontWeight: same ? 400 : 700, background: same ? "transparent" : "rgba(255,77,77,0.15)", borderRadius: 2 }}>{ca}</span>
          );
        })}
      </div>
      <div style={{ fontSize: 10, color: "#4a7a90", marginTop: 8 }}>
        <span style={{ color: "#ff4d4d" }}>■</span> = differing base  <span style={{ color: "#2a4a5a" }}>■</span> = match
      </div>
    </div>
  );
}