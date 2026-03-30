import { useState, useEffect, useRef, useCallback } from "react";

const CellCanvas = ({ canvasRef }) => {
  const animRef = useRef(null);
  const particles = useRef([]);
  const inited = useRef(false);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let w, h;
    const resize = () => { w = c.width = window.innerWidth * 2; h = c.height = window.innerHeight * 2; };
    resize();
    window.addEventListener("resize", resize);
    if (!inited.current) {
      inited.current = true;
      for (let i = 0; i < 60; i++) particles.current.push({
        x: Math.random() * 3200, y: Math.random() * 2200,
        r: 3 + Math.random() * 24, vx: (Math.random() - 0.5) * 0.24, vy: (Math.random() - 0.5) * 0.24,
        pulse: Math.random() * Math.PI * 2, type: Math.random() > 0.45 ? "cell" : "dot"
      });
    }
    const ps = particles.current;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() * 0.001;
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 230) { ctx.strokeStyle = "rgba(59,130,246," + ((1 - d / 230) * 0.08) + ")"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y); ctx.stroke(); }
      }
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -80) p.x = w + 80; if (p.x > w + 80) p.x = -80;
        if (p.y < -80) p.y = h + 80; if (p.y > h + 80) p.y = -80;
        const pulse = Math.sin(t * 0.7 + p.pulse) * 0.3 + 1;
        const r = p.r * pulse;
        if (p.type === "cell" && p.r > 9) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.8);
          g.addColorStop(0, "rgba(96,165,250,0.16)"); g.addColorStop(0.5, "rgba(59,130,246,0.05)"); g.addColorStop(1, "rgba(59,130,246,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(96,165,250,0.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, r * 1.8, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = "rgba(96,165,250," + (0.25 + pulse * 0.12) + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [canvasRef]);
  return null;
};

const glassStyle = (accent) => ({
  backdropFilter: "blur(24px) saturate(1.4)",
  background: accent ? "linear-gradient(135deg,rgba(59,130,246,0.1),rgba(59,130,246,0.03))" : "linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))",
  border: accent ? "1px solid rgba(59,130,246,0.3)" : "1px solid rgba(255,255,255,0.1)",
  borderRadius: 16, padding: "16px 22px"
});

const G = ({ children, className, accent }) => <div className={className || ""} style={glassStyle(accent)}>{children}</div>;
const Sp = ({ children }) => <sup style={{ fontSize: "0.55em", color: "#525252", verticalAlign: "super", marginLeft: 2 }}>{children}</sup>;
const SL = ({ children }) => <p className="text-sm font-medium tracking-widest text-neutral-500 uppercase mb-4">{children}</p>;
const H2 = ({ children, sz }) => <h2 style={{ fontSize: sz || "clamp(2rem,4vw,3.2rem)", fontWeight: 300, color: "#fff", lineHeight: 1.05 }}>{children}</h2>;
const W = ({ children, wide }) => <div className="flex items-center justify-center min-h-full w-full px-6 md:px-12 py-10"><div style={{ width: "100%", maxWidth: wide ? 900 : 720 }}>{children}</div></div>;

const S1 = () => (
  <div className="flex flex-col items-center justify-center h-full text-center px-8">
    <p className="text-sm font-medium tracking-widest text-neutral-500 uppercase mb-8">Generate Biomedicines | Strategy Discussion</p>
    <h1 style={{ fontSize: "clamp(2.4rem,5.5vw,5rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 0.95, color: "#fff" }}>CAR-T Cell Therapy<br/><span className="text-neutral-300">Strategic Landscape</span><br/>{"& Opportunities"}</h1>
    <p className="text-neutral-400 mt-8 text-base md:text-lg max-w-2xl">Generative Biology and the Next Chapter of Cell Therapy</p>
    <p className="text-neutral-600 mt-12 text-sm">John Finn · April 3rd, 2026</p>
  </div>
);

const S2 = () => {
  const items = ["CAR-T fundamentals: what it is and why it matters","Market size, growth, and competitive dynamics","The three biggest unsolved problems","Insurance, reimbursement, and the access gap","Where generative biology creates value","Strategic recommendations"];
  return (<W><SL>Roadmap</SL><H2 sz="clamp(2rem,4vw,3.4rem)">What We Will Cover</H2>
    <div className="mt-8 space-y-4">{items.map((t,i)=><div key={i} className="flex items-start gap-4"><span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium" style={{background:"rgba(59,130,246,0.15)",color:"#60a5fa",border:"1px solid rgba(59,130,246,0.3)"}}>{i+1}</span><span className="text-neutral-300 text-base pt-1">{t}</span></div>)}</div>
    <p className="text-neutral-600 text-sm italic mt-8">About 20 minutes plus Q and A</p>
  </W>);
};

const S3 = () => (
  <W><SL>The Science</SL><H2>How CAR-T Works</H2>
    <p className="text-neutral-400 text-base mt-4 leading-relaxed">A patient's T cells are collected, genetically engineered to express a chimeric antigen receptor (CAR), expanded ex vivo, and reinfused. The CAR combines an antigen-binding domain (scFv), transmembrane region, costimulatory domains (CD28 or 4-1BB), and activation domain (CD3z).<Sp>10</Sp></p>
    <p className="text-neutral-400 text-base mt-3 leading-relaxed">Four generations developed, each improving persistence, cytotoxicity, and safety.<Sp>10</Sp> Efficacy driven by uniform antigen expression, permissive TME, and durable T-cell persistence.<Sp>13</Sp></p>
    <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-2">
      {["scFv Binder","Hinge","TM Domain","CD28 / 4-1BB","CD3z"].map((d,i)=><div key={i} className="flex items-center gap-2 flex-shrink-0"><div className="px-4 py-2.5 rounded-xl text-sm text-center" style={{background:i===3?"rgba(59,130,246,0.15)":"rgba(255,255,255,0.06)",border:i===3?"1px solid rgba(59,130,246,0.4)":"1px solid rgba(255,255,255,0.1)",color:i===3?"#60a5fa":"#a3a3a3",minWidth:80,backdropFilter:"blur(16px)"}}>{d}</div>{i<4&&<span className="text-neutral-600">{">"}</span>}</div>)}
    </div>
    <div className="flex gap-4 mt-6 flex-wrap">
      {[["7","FDA-approved products","13"],["4 gen","of CAR design","10"],["CD19+BCMA","approved targets","13"]].map(([s,l,c],i)=><G key={i} className="flex-1 min-w-[110px]"><p className="text-2xl font-light text-white">{s}</p><p className="text-neutral-500 text-sm mt-1">{l}<Sp>{c}</Sp></p></G>)}
    </div>
  </W>
);

const S4 = () => (
  <W><SL>The Market</SL><H2>A $5B+ Market in Early Innings</H2>
    <div className="mt-6 space-y-4">
      {[["$7.2B","Projected 2026 market size","1"],["$13.8B","Projected 2031, CAGR roughly 13.7%; other estimates reach $22-25B by 2033-34","1 2 5"],["$1.8-2.0B","CARVYKTI annualized, on pace for market leader 2026","7"]].map(([s,l,c],i)=><G key={i}><div className="flex items-baseline gap-5"><span style={{fontSize:"clamp(1.8rem,3vw,2.8rem)",fontWeight:300,color:"#fff"}}>{s}</span><span className="text-neutral-400 text-sm">{l}<Sp>{c}</Sp></span></div></G>)}
    </div>
    <p className="text-neutral-400 text-sm mt-4">Growth driven by indication expansion, manufacturing capacity, and physician comfort.<Sp>7</Sp></p>
    <p className="text-neutral-500 text-sm mt-2">Yescarta holds roughly 25% product share, CD19 dominant<Sp>1</Sp> · North America 61-68%<Sp>1 2</Sp> · APAC fastest, China leads in trials<Sp>3</Sp></p>
  </W>
);

const S5 = () => (
  <W><SL>Competition</SL><H2>250+ Companies. 500+ Drugs.<Sp>4</Sp></H2>
    <div className="mt-5 space-y-4">
      <G><p className="text-white text-base font-medium mb-2">Dominant Incumbents<Sp>2</Sp></p><p className="text-neutral-400 text-sm">Gilead/Kite (Yescarta, Tecartus) · BMS (Abecma, Breyanzi) · J&J/Legend (CARVYKTI) · Novartis (Kymriah)</p></G>
      <G accent><p className="text-blue-400 text-base font-medium mb-2">Rising Challengers</p><p className="text-neutral-400 text-sm">Autolus (Aucatzyl, approved 2025)<Sp>7</Sp> · Allogene<Sp>21</Sp> · Kyverna<Sp>24</Sp> · CRISPR Therapeutics<Sp>24</Sp></p></G>
      <G><p className="text-white text-base font-medium mb-2">Competing Modalities</p><p className="text-neutral-400 text-sm">Bispecific T-cell engagers (BiTEs), off-the-shelf and lower cost</p></G>
    </div>
    <p className="text-neutral-500 text-sm mt-5">1,000+ active trials; over 50% in APAC<Sp>3</Sp> · Kymriah losing share<Sp>7</Sp></p>
  </W>
);

const S6 = () => (
  <div className="flex flex-col items-center justify-center h-full text-center px-8">
    <h1 style={{fontSize:"clamp(3rem,7vw,5.5rem)",fontWeight:300,color:"#fff",lineHeight:0.95,letterSpacing:"-0.02em"}}>THREE UNSOLVED<br/>PROBLEMS</h1>
    <p className="text-neutral-500 text-base mt-6">That define the next decade of CAR-T</p>
    <div className="flex gap-5 mt-10 flex-wrap justify-center">{["Solid Tumors","Manufacturing","Autoimmune Expansion"].map((t,i)=><span key={i} className="px-5 py-2.5 rounded-full text-sm" style={{border:"1px solid rgba(255,255,255,0.15)",color:"#a3a3a3",backdropFilter:"blur(12px)"}}>{t}</span>)}</div>
  </div>
);

const S7 = () => (
  <W><SL>Problem 01</SL><H2>The Solid Tumor Wall</H2>
    <p className="text-blue-400 text-sm mt-3">No approved CAR-T for solid tumors, which represent roughly 90% of cancer diagnoses<Sp>13</Sp></p>
    <div className="mt-4"><p className="text-neutral-500 text-sm font-medium uppercase tracking-wider mb-3">Why it is hard<Sp>13</Sp></p>
      {["No distinct tumor-specific antigens","Immunosuppressive TME impairs efficacy","Tumor heterogeneity","Off-tumor toxicity risk"].map((t,i)=><div key={i} className="flex items-center gap-3 py-1"><span className="text-red-400 text-sm">x</span><span className="text-neutral-400 text-sm">{t}</span></div>)}
    </div>
    <div className="mt-4"><p className="text-neutral-500 text-sm font-medium uppercase tracking-wider mb-3">What is being tried</p>
      {[["Dual-antigen and logic-gated CARs","12"],["Armored CARs that secrete cytokines in the TME","15"],["CRISPR PD-1 knockout for improved persistence","10"],["Oncolytic virus combinations","10"]].map(([t,c],i)=><div key={i} className="flex items-center gap-3 py-1"><span className="text-green-400 text-sm">+</span><span className="text-neutral-400 text-sm">{t}<Sp>{c}</Sp></span></div>)}
    </div>
    <p className="text-neutral-600 text-sm mt-4 italic">Afami-cel (TCR-T, not CAR-T) approved for synovial sarcoma: ORR 36%, DoR 17.3 months<Sp>14</Sp></p>
  </W>
);

const S8 = () => (
  <W><SL>Problem 02</SL><H2>Manufacturing Cannot Scale</H2>
    <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-2">
      {["Leukapheresis","Enrichment","Transduction","Expansion","QC","Cryo","Infusion"].map((s,i)=><div key={i} className="flex items-center gap-2 flex-shrink-0"><span className="px-3 py-1.5 rounded-lg text-xs text-neutral-400" style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(12px)"}}>{s}</span>{i<6&&<span className="text-neutral-700 text-xs">{">"}</span>}</div>)}<Sp>11</Sp>
    </div>
    <div className="flex gap-4 mt-5 flex-wrap">
      {[["3-4 wk","collection to infusion","11"],["$350-475K","per treatment","11"],["Under 10%","eligible patients treated in Germany","16"]].map(([s,l,c],i)=><G key={i} className="flex-1 min-w-[100px]"><p className="text-xl font-light text-white">{s}</p><p className="text-neutral-500 text-xs mt-1">{l}<Sp>{c}</Sp></p></G>)}
    </div>
    <p className="text-neutral-400 text-sm mt-4">Centralized manufacturing in North America, Asia, and EU only<Sp>11</Sp></p>
    <p className="text-neutral-500 text-sm font-medium uppercase tracking-wider mt-4 mb-3">Emerging solutions</p>
    {[["Allogeneic off-the-shelf from donors or iPSCs","12 15"],["Non-viral delivery: Sleeping Beauty, piggyBac, CRISPR/LNP","11"],["In vivo CAR-T using mRNA/LNP delivery","20"],["Automated, decentralized manufacturing","16"]].map(([t,c],i)=><p key={i} className="text-neutral-400 text-sm py-0.5">{"- "}{t}<Sp>{c}</Sp></p>)}
  </W>
);

const S9 = () => (
  <W><SL>Problem 03</SL><H2>Beyond Cancer</H2>
    <p className="text-neutral-400 text-sm mt-3">CAR-T for autoimmune conditions, a potential 10 to 100x market expansion. CD19/BCMA targets deplete pathogenic B cells for an immune reset.<Sp>17 22</Sp></p>
    <div className="mt-5 space-y-3">
      {[["2021","First CD19 CAR-T for refractory SLE, sustained remission observed","19"],["Mid-2025","119 trials for autoimmune diseases registered, most Phase I","18"],["2026","mRNA CAR-T for myasthenia gravis selected by Nature Medicine as one of 11 Trials That Will Shape Medicine","23"]].map(([y,d,c],i)=><div key={i} className="flex gap-4 items-start"><span className="text-blue-400 text-sm font-medium flex-shrink-0 w-20">{y}</span><span className="text-neutral-400 text-sm">{d}<Sp>{c}</Sp></span></div>)}
    </div>
    <p className="text-neutral-500 text-sm mt-4">SLE, lupus nephritis, myasthenia gravis, stiff person syndrome, scleroderma, myositis<Sp>18 25</Sp></p>
    <div className="flex gap-3 mt-4 flex-wrap">
      {[["Kyverna","KYV-101, SPS BLA","24"],["Allogene","ALLO-329, POC 1H26","21"],["CRISPR","CTX112 allogeneic","24"]].map(([n,d,c],i)=><G key={i} className="flex-1 min-w-[110px]"><p className="text-white text-sm font-medium">{n}</p><p className="text-neutral-500 text-xs mt-1">{d}<Sp>{c}</Sp></p></G>)}
    </div>
    <p className="text-neutral-600 text-sm mt-4">CRS severity generally lower than in oncology settings<Sp>18 19</Sp></p>
  </W>
);

const S10 = () => (
  <W><SL>The Access Gap</SL><H2 sz="clamp(1.8rem,3.5vw,2.8rem)">Who Pays, and Why It Is Broken</H2>
    <div className="mt-5 space-y-3">
      <G><p className="text-green-400 text-sm font-medium mb-2" style={{opacity:0.8}}>Coverage Exists</p>
        <p className="text-neutral-400 text-sm">Commercial plans cover with prior authorization<Sp>29 31</Sp> · Medicare DRG 018 FY26: roughly $314K, up 16.8%<Sp>29 30</Sp></p>
        <p className="text-neutral-400 text-sm mt-1">Medicaid: certain states<Sp>35</Sp> · Copay roughly $510 · OOP max roughly $4,409/yr<Sp>33 31</Sp></p>
      </G>
      <G><p className="text-amber-400 text-sm font-medium mb-2" style={{opacity:0.8}}>Economics Are Broken</p>
        <p className="text-neutral-400 text-sm">Episode median $608K; 8.5% exceed $1M<Sp>33</Sp> · Medicare often falls short of costs<Sp>29 30</Sp></p>
        <p className="text-neutral-400 text-sm mt-1">Only about 2 of 10 eligible patients treated<Sp>29</Sp> · NTAPs insufficient<Sp>30</Sp> · Non-covered burden significant<Sp>29</Sp></p>
      </G>
      <G><p className="text-blue-400 text-sm font-medium mb-2" style={{opacity:0.8}}>Emerging Models</p>
        <p className="text-neutral-400 text-sm">Outcomes-based pricing (Kymriah 28-day model)<Sp>34</Sp> · Installment plans<Sp>36</Sp> · Global case agreements<Sp>29</Sp></p>
        <p className="text-neutral-400 text-sm mt-1">MA-based rates by FY2029<Sp>30</Sp> · European HTA negotiation<Sp>29</Sp></p>
      </G>
    </div>
  </W>
);

const S11 = () => (
  <div className="flex flex-col items-center justify-center h-full text-center px-8">
    <h1 style={{fontSize:"clamp(3rem,7vw,5.5rem)",fontWeight:300,color:"#fff",lineHeight:0.95,letterSpacing:"-0.02em"}}>WHERE GENERATE<br/>FITS</h1>
    <p className="text-neutral-400 text-base mt-6">Generative biology applied to the biggest unsolved problems in cell therapy</p>
  </div>
);

const S12 = () => (
  <W><SL>The Platform</SL><H2>Generate Biomedicines</H2>
    <p className="text-neutral-400 text-sm mt-4 leading-relaxed">Continuous loop: generate, build, measure, learn. ML-driven protein design that produces proteins never before seen in nature.<Sp>26 27</Sp></p>
    <div className="flex items-center justify-center gap-3 my-6 flex-wrap">
      {["Generate","Build","Measure","Learn"].map((s,i)=><div key={i} className="flex items-center gap-3"><span className="px-4 py-2.5 rounded-xl text-sm" style={{border:"1px solid rgba(59,130,246,0.3)",color:"#60a5fa",background:"rgba(59,130,246,0.08)",backdropFilter:"blur(12px)"}}>{s}</span>{i<3 && <span className="text-blue-400" style={{opacity:0.4}}>{">"}</span>}{i===3 && <span className="text-blue-400" style={{opacity:0.4}}>{"~"}</span>}</div>)}
    </div>
    <div className="space-y-3">
      <G><div className="flex items-baseline gap-4"><span className="text-white text-base font-medium">$65M</span><span className="text-neutral-400 text-sm">Novartis upfront, including $15M equity<Sp>28</Sp></span></div></G>
      <G><div className="flex items-baseline gap-4"><span className="text-white text-base font-medium">GB-0895</span><span className="text-neutral-400 text-sm">Phase 3 SOLAIRIA trials, roughly 1,600 patients, 89-day half-life, twice-yearly dosing<Sp>38</Sp></span></div></G>
      <G><div className="flex items-baseline gap-4"><span className="text-white text-base font-medium">Chroma</span><span className="text-neutral-400 text-sm">De novo design model, produces functional proteins from scratch<Sp>32</Sp></span></div></G>
    </div>
  </W>
);

const S13 = () => (
  <W><SL>Opportunity 01</SL><H2>Better-Designed CARs</H2>
    <p className="text-neutral-500 text-sm mt-3">Every CAR component is a protein that can be computationally optimized<Sp>10 12</Sp></p>
    <div className="mt-5 space-y-3">
      <G><p className="text-neutral-300 text-sm">Novel binding domains with tunable affinity for tumor antigens</p></G>
      <G><p className="text-neutral-300 text-sm">Optimized costimulatory configurations, balancing persistence and cytotoxicity<Sp>12</Sp></p></G>
      <G><p className="text-neutral-300 text-sm">Lower immunogenicity through protein resurfacing<Sp>32</Sp></p></G>
      <G><p className="text-neutral-300 text-sm">Multi-specific binders that target two or more antigens simultaneously<Sp>15</Sp></p></G>
    </div>
    <p className="text-neutral-600 text-sm mt-5 italic">Generative design searches a far larger space and co-optimizes multiple properties at once.<Sp>26</Sp></p>
  </W>
);

const S14 = () => (
  <W><SL>Opportunity 02</SL><H2>Cracking Solid Tumors</H2>
    <p className="text-neutral-500 text-sm mt-3">The core challenge: finding antigens present on tumor cells but absent from healthy tissue<Sp>13</Sp></p>
    <div className="mt-5 space-y-3">
      <G><p className="text-neutral-300 text-sm">De novo binders to defined epitopes on tumor-associated antigens<Sp>27</Sp></p></G>
      <G><p className="text-neutral-300 text-sm">Logic-gated CARs that require multiple activation signals<Sp>12</Sp></p></G>
      <G><p className="text-neutral-300 text-sm">Engineered armored proteins to modify the tumor microenvironment<Sp>15</Sp></p></G>
    </div>
    <G accent className="mt-5"><p className="text-blue-400 text-sm">Chroma builds functional proteins from scratch. Applied to solid tumor antigens, this capability could reshape the field.<Sp>32</Sp></p></G>
  </W>
);

const S15 = () => (
  <W><SL>Opportunity 03</SL><H2>Enabling Next-Gen Delivery</H2>
    <p className="text-neutral-400 text-sm mt-3">In vivo CAR-T requires delivering genetic cargo to T cells inside the body.<Sp>20</Sp></p>
    <div className="mt-5 space-y-3">
      <G><p className="text-neutral-300 text-sm">Novel targeting ligands for T-cell-directed nanoparticles</p></G>
      <G><p className="text-neutral-300 text-sm">Engineered viral capsids with improved T-cell tropism</p></G>
      <G><p className="text-neutral-300 text-sm">mRNA-encoded CARs optimized for expression and stability</p></G>
    </div>
    <G accent className="mt-5"><p className="text-white text-sm font-medium mb-2">Partnership Model</p><p className="text-neutral-400 text-sm">Generate as a platform partner to CAR-T developers, supplying best-in-class molecular components. Follows the Novartis collaboration model.<Sp>28</Sp></p><p className="text-neutral-500 text-sm mt-2">Reducing manufacturing complexity has direct reimbursement and access implications.<Sp>29 11</Sp></p></G>
  </W>
);

const S16 = () => (
  <W><SL>Risk Factors</SL><H2>What Could Go Wrong</H2>
    <div className="mt-5 space-y-3">
      {[["Regulatory: FDA reviewing secondary malignancy signals, evolving path for AI-designed components","29"],["Pricing: $350-475K per treatment is not sustainable for broader indications, Medicare gaps remain","29 30"],["Competition: 250+ companies in the space, BiTEs taking share","4"],["Geography: China expanding rapidly with lower-cost manufacturing","3"],["Technical: generative protein design for cell therapy is still early-stage",""]].map(([t,c],i)=><div key={i} className="flex items-start gap-3 py-1"><span className="text-neutral-600 text-base mt-0.5">!</span><span className="text-neutral-400 text-sm">{t}{c && <Sp>{c}</Sp>}</span></div>)}
    </div>
    <G className="mt-5"><p className="text-white text-sm font-medium mb-2">Mitigation</p><p className="text-neutral-400 text-sm">Start with partnerships and licensing to contain risk. Focus on solid tumor binding domains where the differentiation is clearest.</p></G>
  </W>
);

const S17 = () => (
  <W wide>
    <SL>Competitive Positioning</SL><H2 sz="clamp(1.6rem,3vw,2.4rem)">Where Generate Sits, and Where It Is Going</H2>
    <div className="mt-6 relative" style={{ aspectRatio: "16/10", maxHeight: "55vh" }}>
      <div className="absolute inset-0 flex flex-col">
        <div className="absolute left-0 top-0 bottom-0 flex items-center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span className="text-neutral-600 text-xs tracking-wider uppercase">Cell Therapy Depth</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-center">
          <span className="text-neutral-600 text-xs tracking-wider uppercase">Platform Breadth</span>
        </div>
        <div className="ml-8 mb-6 flex-1 relative" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="absolute top-1/2 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          <div className="absolute left-1/2 top-0 bottom-0 w-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          <span className="absolute text-[10px] text-neutral-700 italic" style={{ top: "8%", left: "12%" }}>Deep Cell Therapy / Narrow Platform</span>
          <span className="absolute text-[10px] italic" style={{ top: "8%", right: "6%", color: "rgba(59,130,246,0.4)" }}>Deep Cell Therapy / Broad Platform</span>
          <span className="absolute text-[10px] text-neutral-700 italic" style={{ bottom: "8%", left: "12%" }}>No Cell Therapy / Narrow</span>
          <span className="absolute text-[10px] text-neutral-700 italic" style={{ bottom: "8%", right: "6%" }}>Broad Platform / Early Cell Therapy</span>
          {[{n:"Gilead/Kite",x:"18%",y:"18%"},{n:"BMS",x:"28%",y:"22%"},{n:"J&J/Legend",x:"22%",y:"30%"},{n:"Novartis",x:"32%",y:"14%"},{n:"Kyverna",x:"14%",y:"38%"},{n:"Allogene",x:"24%",y:"42%"}].map((p,i)=><div key={i} className="absolute flex items-center gap-1.5" style={{left:p.x,top:p.y}}><div className="w-2.5 h-2.5 rounded-full" style={{background:"rgba(255,255,255,0.25)"}}/><span className="text-neutral-500 text-xs whitespace-nowrap">{p.n}</span></div>)}
          <div className="absolute flex flex-col items-center" style={{right:"12%",top:"22%"}}><div className="px-4 py-3 rounded-xl text-center" style={{border:"1px dashed rgba(59,130,246,0.35)",background:"rgba(59,130,246,0.04)"}}><span className="text-blue-400 text-xs font-medium" style={{opacity:0.7}}>WHITESPACE</span><p className="text-blue-400 text-[10px] mt-0.5" style={{opacity:0.4}}>No player combines generative<br/>protein design + cell therapy</p></div></div>
          <div className="absolute flex items-center gap-2" style={{right:"18%",bottom:"22%"}}><div className="w-3.5 h-3.5 rounded-full" style={{background:"rgba(59,130,246,0.6)",boxShadow:"0 0 12px rgba(59,130,246,0.3)"}}/><span className="text-blue-400 text-sm font-medium">Generate</span></div>
          <div className="absolute flex items-center gap-1.5" style={{right:"32%",bottom:"30%"}}><div className="w-2.5 h-2.5 rounded-full" style={{background:"rgba(255,255,255,0.25)"}}/><span className="text-neutral-500 text-xs">Absci</span></div>
          <div className="absolute flex items-center gap-1.5" style={{left:"16%",bottom:"24%"}}><div className="w-2 h-2 rounded-full" style={{background:"rgba(255,255,255,0.15)"}}/><span className="text-neutral-600 text-[10px]">Traditional CROs</span></div>
          <svg className="absolute" style={{left:0,top:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"}}><defs><marker id="ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="rgba(59,130,246,0.5)"/></marker></defs><line x1="75%" y1="72%" x2="78%" y2="38%" stroke="rgba(59,130,246,0.35)" strokeWidth="1.5" strokeDasharray="6 4" markerEnd="url(#ah)"/></svg>
          <div className="absolute text-[10px] text-blue-400 font-medium" style={{right:"2%",top:"48%",opacity:0.5}}>Strategy</div>
        </div>
      </div>
    </div>
    <div className="mt-4 flex gap-4 flex-wrap">
      <G className="flex-1 min-w-[200px]"><p className="text-neutral-300 text-sm">Incumbents in the top-left cannot easily build a generative AI platform. That requires years of data and ML infrastructure.</p></G>
      <G accent className="flex-1 min-w-[200px]"><p className="text-blue-400 text-sm">Generate can move up into cell therapy through partnerships faster than incumbents can move right into generative AI.</p></G>
    </div>
  </W>
);

const S18 = () => (
  <W><SL>Incubator Model</SL><H2 sz="clamp(1.6rem,3vw,2.4rem)">Spin Out, Do Not Build Out</H2>
    <p className="text-neutral-400 text-sm mt-4">Follow the Flagship playbook that created Generate itself: seed focused spinouts with platform IP instead of building a monolithic cell therapy division.</p>
    <div className="mt-5 space-y-3">
      <G><p className="text-white text-sm font-medium mb-1">Capital Efficiency</p><p className="text-neutral-400 text-sm">Seed with IP and a small capital commitment, retain equity. The spinout raises its own Series A, keeping Generate's burn rate contained.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Pipeline Multiplication</p><p className="text-neutral-400 text-sm">Each spinout pursues one CAR-T application. Core team stays lean. Every spinout generates data that feeds back into the platform.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Portfolio Optionality</p><p className="text-neutral-400 text-sm">A single failure does not affect the core business. A single success returns equity upside, licensing fees, and royalties.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Talent Attraction</p><p className="text-neutral-400 text-sm">A dedicated spinout with its own equity pool and CEO is far more compelling to cell therapy specialists than a platform role.</p></G>
    </div>
  </W>
);

const S19 = () => (
  <W><SL>Incubator Model</SL><H2 sz="clamp(1.6rem,3vw,2.4rem)">Critical Guardrails</H2>
    <p className="text-neutral-400 text-sm mt-4">Each spinout becomes a paying platform customer, generating licensing fees, milestones, and clinical data that publicly validates the Generate engine.</p>
    <div className="mt-5 space-y-3">
      <G><p className="text-white text-sm font-medium mb-1">IP Architecture</p><p className="text-neutral-400 text-sm">Draw clear lines between platform IP (models, data, algorithms) and spinout IP (specific molecules). Blurred boundaries have killed incubator models before.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Governance</p><p className="text-neutral-400 text-sm">Establish an allocation framework for overlapping programs: which go where, how platform access is prioritized across spinouts.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Timing</p><p className="text-neutral-400 text-sm">The window is now. Platform is validated (Novartis, GB-0895 Phase 3), but CAR-T is still a new vertical for Generate.</p></G>
      <G><p className="text-white text-sm font-medium mb-1">Exit Pathways</p><p className="text-neutral-400 text-sm">Pharma acquisition at a premium for AI-designed components plus clinical data, independent IPO, or reabsorption into Generate.</p></G>
    </div>
  </W>
);

const S20 = () => (
  <div className="flex flex-col justify-center h-full px-8 md:px-16 max-w-3xl mx-auto">
    <SL>Recommendations</SL><H2 sz="clamp(2.2rem,4.5vw,3.8rem)">Three Moves</H2>
    <div className="mt-10 space-y-6">
      {[["0-12 MO","Partnerships with 1-2 developers: validate for novel tumor binding domains"],["1-3 YR","Produce internal component library: scFvs, nanobodies, costimulatory domains. Prepare for spinouts or licensing"],["3-5 YR","Evaluate scale opportunities and manufacturing partner capabilities"]].map(([b,t],i)=><div key={i} className="flex items-start gap-5"><div className="flex-shrink-0 flex flex-col items-center"><span className="w-10 h-10 rounded-full flex items-center justify-center text-base font-light" style={{background:"rgba(59,130,246,0.15)",color:"#60a5fa",border:"1px solid rgba(59,130,246,0.3)"}}>{i+1}</span><span className="text-xs text-blue-400 mt-1.5 text-center" style={{width:60,opacity:0.6}}>{b}</span></div><p className="text-neutral-300 text-base pt-2 leading-relaxed">{t}</p></div>)}
    </div>
  </div>
);

const S21 = () => (
  <div className="flex flex-col items-center justify-center h-full text-center px-8">
    <p className="text-neutral-300 font-light italic max-w-2xl" style={{fontSize:"clamp(1.4rem,2.5vw,2rem)",lineHeight:1.4}}>The future of CAR-T is not just better cells. It is better-designed proteins inside those cells. That is where Generate belongs.</p>
    <div className="flex gap-8 mt-12 flex-wrap justify-center">
      {[["$5B+","today","1 2"],["$15B+","by 2030s","1 2"],["3 problems","all protein engineering","13 11 18"]].map(([s,l,c],i)=><div key={i} className="text-center"><p className="text-white text-3xl font-light">{s}</p><p className="text-neutral-500 text-sm">{l}<Sp>{c}</Sp></p></div>)}
    </div>
    <p className="text-neutral-500 text-base mt-12">John Finn · Questions welcome</p>
    <p className="text-neutral-700 text-sm mt-5">38 sources · Citations on following slides · April 2026</p>
  </div>
);

const S22 = () => (
  <W wide><SL>Appendix A1</SL><H2 sz="clamp(1.5rem,3vw,2.2rem)">Approved CAR-T Products<Sp>13 7</Sp></H2>
    <div className="mt-5 overflow-x-auto"><table className="w-full text-sm text-left"><thead><tr className="text-neutral-500 border-b border-neutral-700"><th className="py-2.5 pr-3">Product</th><th className="py-2.5 pr-3">Target</th><th className="py-2.5 pr-3">Company</th><th className="py-2.5 pr-3">Indication</th><th className="py-2.5">Costim</th></tr></thead><tbody className="text-neutral-400">
      {[["Kymriah","CD19","Novartis","B-ALL, DLBCL","4-1BB"],["Yescarta","CD19","Gilead/Kite","LBCL, FL","CD28"],["Tecartus","CD19","Gilead/Kite","MCL","CD28"],["Breyanzi","CD19","BMS","LBCL","4-1BB"],["Abecma","BCMA","BMS/2seventy","Mult. myeloma","4-1BB"],["CARVYKTI","BCMA","J&J/Legend","Mult. myeloma","4-1BB"],["Aucatzyl","CD19","Autolus","B-ALL","OX40+4-1BB"]].map((row,i)=><tr key={i} className="border-b border-neutral-800/50">{row.map((c,j)=><td key={j} className="py-2 pr-3">{c}</td>)}</tr>)}
    </tbody></table></div>
  </W>
);

const S23 = () => (
  <W><SL>Appendix A2</SL><H2 sz="clamp(1.5rem,3vw,2.2rem)">Key Autoimmune Trials, 2026</H2>
    <div className="mt-5 space-y-4">
      <G><p className="text-white text-sm font-medium">Kyverna KYV-101<Sp>24</Sp></p><p className="text-neutral-400 text-sm mt-1">Phase II topline SPS (early 2026); potential first BLA</p></G>
      <G><p className="text-white text-sm font-medium">Allogene ALLO-329<Sp>21</Sp></p><p className="text-neutral-400 text-sm mt-1">Phase I POC: SLE, lupus nephritis, scleroderma, myositis (1H 2026)</p></G>
      <G><p className="text-white text-sm font-medium">CRISPR CTX112<Sp>24</Sp></p><p className="text-neutral-400 text-sm mt-1">Expanded basket across autoimmune indications</p></G>
      <G><p className="text-white text-sm font-medium">Cartesian Descartes-08<Sp>23</Sp></p><p className="text-neutral-400 text-sm mt-1">Phase 3 mRNA CAR-T for myasthenia gravis</p></G>
    </div>
  </W>
);

const S24 = () => (
  <W><SL>Appendix A3</SL><H2 sz="clamp(1.5rem,3vw,2.2rem)">Generate Platform, CAR-T Relevance</H2>
    <div className="mt-5 space-y-3">
      {[["De novo protein-protein interaction design (Chroma)","32"],["Protein resurfacing for reduced immunogenicity","32"],["Multi-property co-optimization","26"],["High-throughput experimental validation loop","27"],["Novartis validates platform for novel biologics","28"],["GB-0895 Phase 3, clinical-stage proof","38"]].map(([t,c],i)=><G key={i}><p className="text-neutral-300 text-sm">{t}<Sp>{c}</Sp></p></G>)}
    </div>
  </W>
);

const S25 = () => (
  <W><SL>Appendix A4</SL><H2 sz="clamp(1.5rem,3vw,2.2rem)">Medicare Reimbursement, FY2026<Sp>29 30</Sp></H2>
    <div className="mt-5 space-y-3">
      {[["MS-DRG 018 base: roughly $314,176",""],["NTAPs: Breyanzi roughly $316,860; Tecelra roughly $472,550",""],["Outlier threshold: $40,397 (down 13%)",""],["MA-based rates by FY2029",""],["Outpatient: ASP+6%, 72-hour rule limits incentives",""],["PFS rule: bundle manufacturing prep into product payment","37"]].map(([t,c],i)=><G key={i}><p className="text-neutral-300 text-sm">{t}{c && <Sp>{c}</Sp>}</p></G>)}
    </div>
  </W>
);

const S26 = () => (
  <W wide><SL>Sources 1/2</SL><H2 sz="clamp(1.3rem,2.5vw,1.8rem)">References 1 through 19</H2>
    <div className="mt-4 space-y-1 text-xs text-neutral-500 leading-relaxed">
      {[["1","MarketsandMarkets, CAR T-Cell Therapy Market 2026-2031"],["2","Grand View Research, Market 2033"],["3","Roots Analysis, 5th Ed (Aug 2025)"],["4","ResearchAndMarkets, Competitive Landscape 2026"],["5","BCC Research, Market (Mar 2025)"],["7","Vision Life Sciences, Pipeline (Feb 2026)"],["10","Zhang et al. Front Immunol 15:1519671 (Jan 2025)"],["11","Ferreira et al. Mol Ther (Jun 2025). PMC"],["12","Li et al. J Hematol Oncol 17:105 (Nov 2024)"],["13","Vo et al. J Hematol Oncol 18:91 (Oct 2025)"],["14","Demetri et al. Cancers 17(17):2898 (Sep 2025)"],["15","Sasaki et al. Cancers 17(12):1945 (Jun 2025)"],["16","Weltin et al. Front Bioeng 13:1612248 (Jan 2026)"],["17","Zhu et al. Cell Transplant 35 (Jan 2026)"],["18","Systematic review. Medicine (WK, 2025). 119 trials"],["19","Front Immunol 16:1613878 (Jul 2025)"]].map(([n,t],i)=><p key={i}><span className="text-neutral-400 font-medium">{n}</span> {t}</p>)}
    </div>
  </W>
);

const S27 = () => (
  <W wide><SL>Sources 2/2</SL><H2 sz="clamp(1.3rem,2.5vw,1.8rem)">References 20 through 38</H2>
    <div className="mt-4 space-y-1 text-xs text-neutral-500 leading-relaxed">
      {[["20","Orbital Tx, NHP in vivo (Jul 2025)"],["21","Allogene, SEC filing (Jan 2026)"],["22","English et al. Sci Transl Med (2024)"],["23","UNC / Nature Medicine (Jan 2026)"],["24","BioSpace, autoimmune readouts (Mar 2025)"],["25","Front Immunol 16:1630569 (Oct 2025)"],["26","Generate:Biomedicines, homepage"],["27","Generate, platform page"],["28","Generate, Novartis $65M (Sep 2024)"],["29","AJMC 31(Spec 13) (Feb 2026). Peer-reviewed"],["30","Avalere Health, CAR-T policies (Sep 2025)"],["31","Cell Therapy 360 (BMS), insurance"],["32","Eisenstein. Nat Biotechnol 41:303 (2023)"],["33","Di et al. JNCI Cancer Spectrum 8(4) (2024)"],["34","AJMC, Kymriah outcomes model"],["35","BMT InfoNet, financial. Nonprofit"],["36","AJMC, payment models"],["37","AABB, 2026 PFS rule (Jul 2025)"],["38","Generate, GB-0895 SOLAIRIA (Dec 2025)"]].map(([n,t],i)=><p key={i}><span className="text-neutral-400 font-medium">{n}</span> {t}</p>)}
    </div>
    <p className="text-neutral-600 text-xs mt-5">All sources reviewed for PhD-level credibility. Tier 1: Peer-reviewed and government. Tier 2: Market research. Tier 3: Corporate (company claims only).</p>
  </W>
);

const allSlides = [S1,S2,S3,S4,S5,S6,S7,S8,S9,S10,S11,S12,S13,S14,S15,S16,S17,S18,S19,S20,S21,S22,S23,S24,S25,S26,S27];

export default function App() {
  const [cur, setCur] = useState(0);
  const [vis, setVis] = useState(true);
  const tmr = useRef(null);
  const canvasRef = useRef(null);
  const total = allSlides.length;
  const next = useCallback(() => setCur(c => Math.min(c + 1, total - 1)), [total]);
  const prev = useCallback(() => setCur(c => Math.max(c - 1, 0)), []);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) { document.exitFullscreen(); } else { document.documentElement.requestFullscreen(); }
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [next, prev]);

  useEffect(() => {
    const fn = () => { setVis(true); clearTimeout(tmr.current); tmr.current = setTimeout(() => setVis(false), 3500); };
    window.addEventListener("mousemove", fn);
    fn();
    return () => { window.removeEventListener("mousemove", fn); clearTimeout(tmr.current); };
  }, []);

  const Slide = allSlides[cur];
  const isFullBleed = cur === 0 || cur === 5 || cur === 10 || cur === 20;

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{ background: "#0F0F0F", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, opacity: 0.6 }} />
      <CellCanvas canvasRef={canvasRef} />
      <div className="absolute inset-0" style={{ background: "rgba(15,15,15,0.42)", zIndex: 1 }} />
      <div key={cur} className="absolute inset-0 overflow-y-auto" style={{ zIndex: 2, animation: "fadeSlide 450ms ease" }}>
        <Slide />
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-opacity duration-300" style={{ opacity: vis ? 1 : 0 }}>
        <button onClick={prev} className="text-neutral-500 hover:text-white transition text-lg px-3 py-1" style={{ opacity: cur === 0 ? 0.2 : 1 }}>{"<"}</button>
        <span className="text-neutral-500 text-xs px-4 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>{cur + 1} / {total}</span>
        <button onClick={next} className="text-neutral-500 hover:text-white transition text-lg px-3 py-1" style={{ opacity: cur === total - 1 ? 0.2 : 1 }}>{">"}</button>
      </div>
      <div className="absolute top-4 right-4 z-50 transition-opacity duration-300" style={{ opacity: vis ? 1 : 0 }}>
        <span className="text-neutral-700 text-xs">Arrow keys to navigate, F for fullscreen</span>
      </div>
      <style>{"@keyframes fadeSlide{from{opacity:0;transform:scale(0.97)}to{opacity:1;transform:scale(1)}}"}</style>
    </div>
  );
}
