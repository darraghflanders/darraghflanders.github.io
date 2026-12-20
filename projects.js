/* =====================================================================
   PROJECT CONTENT  —  edit this file to change anything about a project.

   Every non-hidden object in `projects` becomes:
     • an entry in the top-bar dropdown   (automatic)
     • its own page: project.html?id=<id> (automatic)
     • a card in "Selected work" on index.html if `showOnHome: true`

   Fields
     id           unique, lowercase, no spaces (used in the page URL)
     section      'research'  or  'projects'
     showOnHome   true -> appears in "Selected work" on the main page
     featured     true -> renders larger / primary card in asymmetric layouts
     highlight    short proof-point pill shown on the home page card
     title, type, dates (optional), summary
     objective, methods, findings   -> the three text blocks on the project page
     skills       list of short tags
     art          which conceptual SVG illustration to draw if no `image` is set
     image        optional path to a real photo/figure, e.g. 'images/pymol.png'
     imageAlt     optional alt text for `image`
     links        optional [{label, href}] buttons on the project page
     placeholder  true -> shows a subtle reminder notice on the project page
     hidden       true -> keeps the project out of both menus and home page
   ===================================================================== */

const projects = [

  /* ---------------------------- RESEARCH (3 slots in dropdown; 2 on home) ---------------------------- */
  {
    id: 'egfp',
    page: 'egfp.html',
    section: 'research',
    showOnHome: true,
    featured: true,
    highlight: '2.9 Å → 5.0 Å Modeling · Site-Directed Mutagenesis',
    title: 'Engineering an Analyte Channel in Enhanced Green Fluorescent Protein: Site Directed Mutagenesis and Chloride Induced Fluorescence Quenching of H148Q EGFP',
    image: 'images/egfp.jpg',
    imageAlt: 'PyMOL ribbon structure of H148Q EGFP showing chromophore and mutated residue',
    imageFit: 'contain',
    imageBg: '#000000',
    paper: 'papers/egfp-paper.pdf',
    paperDownload: 'Darragh-Flanders-EGFP-Project-Paper.pdf',
    type: 'BIOCHEMISTRY / COURSE RESEARCH',
    dates: 'Aug – Dec 2026',
    summary: 'Designing, mutating, and expressing the H148Q EGFP variant—from QuikChange PCR and molecular modeling through bacterial purification and fluorescence spectroscopy.',
    objective: 'Investigate how replacing histidine 148 with glutamine may influence the environment surrounding the EGFP chromophore and its fluorescence properties.',
    methods: 'Molecular modeling; QuikChange site-directed mutagenesis PCR; plasmid miniprep with NanoDrop quantification; transformation; bacterial protein expression; nickel affinity purification; SDS-PAGE; Bradford assays; and excitation and emission spectroscopy.',
    findings: 'Molecular modeling suggested that the residue-to-chromophore distance increased from approximately 2.9 Å to 5.0 Å. This is a modeling observation, not proof of altered chloride sensitivity. Mutagenesis yielded plasmid DNA at 138.6 and 150.0 ng/µL (A260/A280 of 1.83 and 1.77). When no colonies were recovered in XL-10 Gold cells, backup mutant DNA was purified and two isolated H148Q plasmids were transformed into BL21 E. coli for protein expression. Experimental spectra and controls are necessary to establish the functional effect.',
    skills: ['Site-directed mutagenesis', 'QuikChange PCR', 'Plasmid miniprep', 'Protein purification', 'Spectroscopy', 'Troubleshooting'],
    art: 'protein'
  },
  {
    id: 'spps',
    page: 'spps.html',
    section: 'research',
    showOnHome: true,
    highlight: 'Fmoc SPPS · LC-MS · E. coli Assays',
    title: 'Solid Phase Synthesis of Antimicrobial Peptides',
    noVisual: true,
    paper: 'papers/spps-paper.pdf',
    paperDownload: 'Darragh-Flanders-Antimicrobial-Peptide-Paper.pdf',
    type: 'CHEMICAL BIOLOGY / PEPTIDE SYNTHESIS',
    dates: 'May 2026',
    summary: 'Synthesizing a custom antimicrobial hexapeptide from scratch via Fmoc solid-phase synthesis, verifying purity by LC-MS, and testing growth inhibition against E. coli.',
    objective: 'Build a short custom peptide from scratch, confirm its purity, and determine whether it inhibits bacterial growth.',
    methods: 'Fmoc solid-phase peptide synthesis with coupling monitored by Kaiser tests; peptide purity quantified by LC-MS; antibacterial activity against E. coli evaluated by OD600 spectrophotometric growth assays.',
    findings: 'The custom hexapeptide was effective against E. coli cells in OD600 growth assays under the conditions tested.',
    skills: ['Fmoc SPPS', 'Kaiser test', 'LC-MS', 'OD600 growth assays', 'Bacterial culture'],
    art: 'peptide'
  },
  {
    id: 'sdh',
    page: 'sdh.html',
    section: 'research',
    showOnHome: false,
    title: 'Effects of Varying pH on SDH Enzyme Activity',
    type: 'BIOCHEMISTRY / COURSE RESEARCH',
    summary: 'Investigating the influence of pH on succinate dehydrogenase activity and kinetic behavior.',
    objective: 'Examine the relationship between pH and succinate dehydrogenase activity under different substrate concentrations.',
    methods: 'Spectrophotometric enzyme assays at pH 6.2, 7.2, and 8.2, followed by kinetic analysis and comparison of estimated Michaelis–Menten parameters.',
    findings: 'The course investigation suggested an activity optimum near pH 7.2 under the conditions tested. This observation is specific to the experimental setup.',
    skills: ['Enzyme assays', 'Spectrophotometry', 'Kinetic analysis', 'Data interpretation'],
    art: 'curve'
  },

  /* ----------------------- PROJECTS (3 slots in dropdown; 2 on home) ---------------------- */
  {
    id: 'oncology-ai',
    page: 'oncology-ai.html',
    section: 'projects',
    showOnHome: true,
    featured: true,
    highlight: '242,035 GDSC Data Points · MSE 2.29 · Live App',
    title: 'Precision Oncology Drug-Response Model',
    noVisual: true,
    type: 'COMPUTATIONAL ONCOLOGY / FEATURED BUILD',
    dates: 'Jun – Aug 2026',
    summary: 'A multimodal PyTorch & RDKit deep neural network trained on 242,035 in vitro drug-sensitivity measurements to predict how cancer mutations like BRAF-V600E and KRAS shape drug response—deployed as an interactive Streamlit simulator.',
    objective: 'Evaluate drug efficacy against specific cancer mutations, such as BRAF-V600E and KRAS, and make those predictions easy for researchers to explore.',
    methods: 'A multimodal deep neural network built in PyTorch and RDKit that integrates a 256-gene mutation matrix. The regression model was trained and validated on 242,035 in vitro data points from the GDSC dataset. A live Streamlit interface lets researchers simulate in silico drug interventions.',
    findings: 'The model reached a mean squared error (MSE) of 2.29 against lab-tested LN_IC50 scores, a measure of drug sensitivity. The Streamlit app quantifies predicted LN_IC50 scores for drugs against specific mutations such as BRAF-V600E and KRAS. Predictions are computational estimates and are not clinical guidance.',
    skills: ['PyTorch', 'RDKit', 'Deep learning', 'Streamlit', 'GDSC data', 'Cancer genomics'],
    art: 'neural',
    links: [{ label: 'Open live Streamlit app ↗', href: 'https://cancer-precision-oncology-dflanders727.streamlit.app/' }]
  },
  {
    id: 'ire1',
    page: 'ire1.html',
    section: 'projects',
    showOnHome: true,
    highlight: 'YDQY Peptide · $450M R&D Plan · 12–15 Yr Roadmap',
    title: 'IRE1α-RP1: Peptide Inhibitor in the RNase Domain of IRE1α',
    image: 'images/ire1a-target.jpg',
    imageAlt: 'Structural diagram of IRE1α showing luminal, transmembrane, and cytosolic domains with active-site residues',
    imageFit: 'contain',
    imageBg: '#ffffff',
    type: 'ONCOLOGY / THERAPEUTIC PROPOSAL',
    dates: 'Nov 2026',
    summary: 'A therapeutic development proposal for IRE1α-RP1 (YDQY), a 4-amino-acid peptide inhibitor targeting the IRE1α RNase pocket in pancreatic cancer—covering mechanism, nanoparticle delivery, clinical timeline, and $450M R&D budget.',
    objective: 'Develop a selective peptide-based therapeutic concept targeting the IRE1α RNase domain in pancreatic cancer without reactive aldehyde liabilities.',
    methods: 'AlphaFold structural modeling of YDQY binding in the IRE1α RNase pocket, paired with clinical trial timeline, nanoparticle delivery, R&D budget, and launch pricing analysis.',
    findings: 'Projects a 12–15 year clinical roadmap (2039–2042) with an estimated $450M total R&D cost and $75,000 six-month treatment course, identifying stable intracellular nanoparticle delivery as the key translational hurdle.',
    skills: ['Target biology', 'Peptide drug design', 'Clinical development', 'Translational strategy'],
    art: 'pathway'
  },

  /* ---------------- Archived / Hidden (delete `hidden: true` to restore) ---------------- */
  {
    id: 'sazinsky',
    section: 'research',
    hidden: true,
    showOnHome: false,
    title: 'Thermostability and pH stability in Aspergillus niger',
    type: 'PROTEIN ENGINEERING / SAZINSKY LAB',
    dates: 'Sep 2026 – Present',
    summary: 'Combining DNA and protein purifications with structure-guided PyMOL analysis to identify mutations that improve thermal and pH stability in Aspergillus niger proteins.',
    objective: 'Understand which mutations make Aspergillus niger proteins more stable at high temperature and across a range of pH values, combining purification experiments with structural analysis.',
    methods: 'DNA and protein purifications carried out alongside more senior student researchers, and structural analysis of the protein in PyMOL.',
    findings: 'My structural analysis in PyMOL contributed to the team’s identification of candidate mutations for improved pH and thermal stability. This work is ongoing and unpublished, so detailed data are not shown here.',
    skills: ['DNA purification', 'Protein purification', 'PyMOL', 'Structural biology', 'Thermostability & pH stability'],
    art: 'thermo'
  },
  {
    id: 'genetics',
    section: 'research',
    hidden: true,
    showOnHome: false,
    title: 'Genetic mapping and complementation',
    type: 'GENETICS / COURSE RESEARCH',
    summary: 'Using model organisms to investigate inheritance, linkage, and the genetic basis of mutant phenotypes.',
    objective: 'Apply classical genetic methods to investigate linkage in Drosophila and complementation in yeast.',
    methods: 'Drosophila crosses, phenotypic screening, linkage analysis, yeast replica plating, and complementation testing.',
    findings: 'The Drosophila investigation estimated linkage at approximately 30–33 cM. Yeast experiments used complementation to investigate the genetic basis of adenine auxotrophy.',
    skills: ['Genetic screening', 'Linkage mapping', 'Yeast culture', 'Statistical analysis'],
    art: 'genetics'
  }
];

/* Labels and headings for each section. */
const SECTIONS = {
  research: {
    name: 'Research',
    anchor: 'research',
    all: 'Selected work',
    headings: { objective: 'Research objective', methods: 'Approach & methods', findings: 'Findings & interpretation', skills: 'Technical skills' }
  },
  projects: {
    name: 'Projects',
    anchor: 'projects',
    all: 'Selected work',
    headings: { objective: 'Project goal', methods: 'Approach & tools', findings: 'Results & outcomes', skills: 'Technical skills' }
  }
};

/* Escape text before it goes into the page. */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* All visible projects for dropdowns and project-to-project paging. */
function visibleProjects(section) {
  return projects.filter(p => !p.hidden && (!section || p.section === section));
}

/* Curated projects shown on the main page under "Selected work". */
function homeProjects(section) {
  return projects.filter(p => !p.hidden && p.showOnHome && (!section || p.section === section));
}

/* Render either a real image (if `p.image` is provided) or a conceptual SVG. */
function projectVisual(p) {
  if (p.noVisual) return '';
  if (p.image) {
    const cls = p.imageFit === 'contain' ? ' class="fit-contain"' : '';
    return `<img${cls} src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">`;
  }
  return art(p.art);
}

/* =====================================================================
   ART KINDS  —  conceptual illustrations, NOT experimental data.
   protein · thermo · peptide · pathway · curve · genetics · neural · docking
   ===================================================================== */
function art(kind) {
  const L = '#8fc3d9';   // line
  const S = '#b9dcea';   // soft line
  const A = '#4cc9f0';   // accent
  const A2 = '#7ee0f5';  // pale accent
  let inner = '';

  if (kind === 'protein') {
    inner = `<g fill="none" stroke="${S}" stroke-width="9" stroke-linecap="round"><path d="M125 48C65 110 170 145 115 192S185 235 220 180 275 120 220 65 135 70 170 130 270 210 300 115"/><path d="M165 35C240 60 100 120 205 153S310 170 265 230" stroke="${A}" stroke-width="5"/></g><circle cx="204" cy="145" r="14" fill="${A2}"/>`;
  } else if (kind === 'thermo') {
    inner = `<g fill="none" stroke-linecap="round"><path d="M70 42V225H345" stroke="${L}" stroke-width="2"/><path d="M85 212C130 212 150 205 165 150S200 70 215 66 300 62 330 62" stroke="${S}" stroke-width="4"/><path d="M85 214C150 214 190 210 215 165S260 76 285 70 320 66 332 66" stroke="${A}" stroke-width="4"/><path d="M165 150V225M232 120V225" stroke="${L}" stroke-width="1.5" stroke-dasharray="4 5"/></g><circle cx="165" cy="150" r="5" fill="${S}"/><circle cx="232" cy="120" r="5" fill="${A2}"/>`;
  } else if (kind === 'peptide') {
    const xs = [120, 160, 200, 240, 280, 320];
    const ys = [135, 105, 135, 105, 135, 105];
    let d = 'M80 135';
    xs.forEach((x, i) => { d += `L${x} ${ys[i]}`; });
    inner = `<circle cx="62" cy="135" r="34" fill="none" stroke="${L}" stroke-width="2"/><circle cx="62" cy="135" r="22" fill="none" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 4"/><path d="${d}" fill="none" stroke="${S}" stroke-width="3"/>` +
      xs.map((x, i) => `<circle cx="${x}" cy="${ys[i]}" r="${i === 5 ? 13 : 11}" fill="${i === 5 ? A : '#1c5a7d'}" stroke="${i === 5 ? A2 : S}" stroke-width="2.5"/>`).join('') +
      xs.map((x, i) => `<path d="M${x} ${ys[i] + (i % 2 ? -11 : 11)}V${ys[i] + (i % 2 ? -34 : 34)}" stroke="${L}" stroke-width="2"/>`).join('');
  } else if (kind === 'pathway') {
    inner = `<g fill="none" stroke="${L}" stroke-width="3"><path d="M55 90H345M55 110H345M200 110V168M200 168L125 220M200 168L275 220"/><rect x="175" y="55" width="50" height="85" rx="18" fill="#1c5a7d"/></g><g fill="${A}"><circle cx="125" cy="220" r="12"/><circle cx="275" cy="220" r="12"/><circle cx="200" cy="168" r="8"/></g>`;
  } else if (kind === 'curve') {
    inner = `<g fill="none" stroke="${L}" stroke-width="2"><path d="M70 42V225H345"/><path d="M85 210C130 130 170 90 330 65" stroke="${A}" stroke-width="4"/><path d="M85 214C150 175 220 140 330 125" stroke="${S}" stroke-width="4"/></g>`;
  } else if (kind === 'neural') {
    const layers = [5, 6, 6, 1];
    const xs = [70, 160, 250, 335];
    const pts = layers.map((n, li) => Array.from({ length: n }, (_, i) => [xs[li], 135 + (i - (n - 1) / 2) * 30]));
    let lines = '';
    for (let l = 0; l < pts.length - 1; l++) pts[l].forEach(a => pts[l + 1].forEach(b => { lines += `M${a[0]} ${a[1].toFixed(1)}L${b[0]} ${b[1].toFixed(1)}`; }));
    inner = `<path d="${lines}" stroke="${L}" stroke-width="1" opacity=".38" fill="none"/>` +
      pts.map((layer, li) => layer.map(p => li === 3
        ? `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${A}" stroke="${A2}" stroke-width="3"/>`
        : `<circle cx="${p[0]}" cy="${p[1].toFixed(1)}" r="7" fill="${li === 0 ? S : '#1c5a7d'}" stroke="${S}" stroke-width="2"/>`).join('')).join('');
  } else if (kind === 'docking') {
    inner = `<path d="M60 60C60 28 150 22 180 60C195 80 175 105 205 130C235 155 215 200 150 215C80 230 55 170 60 60Z" fill="#1c5a7d" stroke="${L}" stroke-width="2.5"/><path d="M215 78L245 95V130L215 147L185 130V95Z" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="round"/><circle cx="245" cy="95" r="6" fill="${A2}"/><circle cx="215" cy="147" r="6" fill="${A2}"/><path d="M245 130L290 150L330 128M290 150V196" stroke="${A}" stroke-width="4" stroke-linecap="round" fill="none"/><g stroke="${S}" stroke-width="1.5" stroke-dasharray="3 5" fill="none"><path d="M185 112L158 118M200 135L168 160"/></g>`;
  } else {
    /* genetics */
    inner = `<g stroke="${S}" fill="none" stroke-width="5"><path d="M90 45C250 90 110 165 300 225M300 45C110 90 250 165 90 225"/></g><g stroke="${A}" stroke-width="2"><path d="M120 58H270M151 83H239M175 110H215M175 155H215M145 184H245M115 209H275"/></g>`;
  }

  return `<svg viewBox="0 0 400 270" role="img" aria-label="Conceptual scientific illustration, not experimental data"><defs><pattern id="grid-${kind}" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="${L}" opacity=".35"/></pattern></defs><rect width="400" height="270" fill="url(#grid-${kind})"/>${inner}<text x="17" y="252" fill="#cfe6f0" font-size="9" letter-spacing="1.5" font-family="system-ui,sans-serif">CONCEPTUAL ILLUSTRATION</text></svg>`;
}
