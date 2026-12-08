/* ======================================================================
   CONTENT — this is the only file you need to edit to update the site.

   HOW IT WORKS
   - Everything between "quotes" is text that appears on the site.
     Change the words, keep the quotes.
   - Anything left empty ("" or []) shows a dashed "To fill in" box on
     the site, so you can see what is still missing.
   - Lines starting with // are notes to you. The site ignores them.
   - Every item in a list ends with a comma.
   - If your text contains a " character, write it as \" instead.
   - For a new paragraph inside one piece of text, add a new "quoted"
     item to the list (see about.paragraphs below).

   IMAGES
   - Put the image file in the "images" folder.
   - Then write its path here, for example  "images/my-photo.jpg".
   - Use simple file names: lowercase, no spaces.

   If the site goes blank after an edit, a quote or comma is missing
   near the last thing you changed.
   ====================================================================== */

window.CONTENT = {

  /* ---------- ABOUT ---------- */
  about: {
    photo: "images/canopy-sky.jpg",
    intro: "I'm Sean Kyoung, a junior at Reedy High School in Frisco, Texas, using AI and computational biology to study how plants defend themselves in a warming climate.",
    paragraphs: [
      "I spent my middle school years in the Korean countryside, and living that close to nature taught me how directly the environment shapes our lives. That idea grew into an interest in biology, and especially in how complex data analysis can turn scattered observations into biological conclusions that help preserve wildlife and guide gene editing.",
      "As AI started to change how science is done, I wanted a field that brought my two interests together. Computational biology was the answer. Steve Jobs said that creativity is just connecting things, and that is how I see this work: connecting protein structures, genomes and machine learning to answer questions no single method can.",
      "This year my ISM research focuses on GBPL3, a plant immune protein that stops working properly in hot weather. I'm using AlphaFold, ESMFold and CALVADOS to predict where it breaks down and how it might be stabilized. One day I hope to contribute to a healthier planet through work in the spirit of Isomorphic Labs, ESMFold and AlphaFold, at the frontier of medicine and gene science.",
    ],
    facts: [
      ["Focus", "Computational Biology / Plant Immunity"],
      ["Program", "Frisco ISD ISM 2026–27"],
      ["School", "Reedy High School, Class of 2028"],
      ["Based in", "Frisco, Texas"],
      ["Contact", "sean.kyoung.309@k12.friscoisd.org"],
    ],
  },

  /* ---------- RESUME ---------- */
  resume: {
    photo: "images/meadow.jpg",
    // Put your resume PDF in the "files" folder, then write its path here,
    // e.g. "files/Sean-Kyoung-Resume.pdf". Empty = no download button.
    file: "files/Sean-Kyoung-Resume.pdf",
    sections: [
      { title: "Research Focus", items: [
        "Computational Biology: exploring how AI can solve foundational challenges in bioinformatics.",
      ] },
      { title: "Education", items: [
        "Reedy High School, Frisco, Texas. 11th grade, expected graduation May 2028.",
        "GPA 4.00 / 4.00. SAT 1510. Class rank 7 / 583.",
        "Relevant coursework: AP Biology, AP Chemistry, AP Physics C, Health Science.",
      ] },
      { title: "Experience", items: [
        "Lead Volunteer, The Colony Public Library (Nov 2024 – present). Over 300 hours structuring and leading the high school volunteer program and monthly science workshops, using interactive learning kits to teach young learners.",
        "Academic & Refugee Tutor, Schoolhouse.world & Light and Salt Academy (Dec 2024 – present). Over 100 hours tutoring Calculus and Physics for students worldwide; mentors refugee children ages 6 to 16 in math, science and US History with weekly slideshows and practice questions.",
      ] },
      { title: "Leadership", items: [
        "Frisco Chapter President, Descreened Project (Dec 2025 – present). Leads biweekly meetings for a non-profit combating screen addiction in Texas; planned outreach that expanded the organization to global chapters.",
        "Secretary, National Green School Society (Aug 2025 – present). Plans school events on environmental awareness and ethnobotany.",
        "Varsity Athlete, Reedy High School Golf Team & AJGA (Aug 2024 – present). 3rd place at UIL District Preview.",
      ] },
      { title: "Honors", items: [
        "President's Volunteer Service Award, Gold Level (2025)",
        "AP Scholar with Distinction & National Recognition Program (2026)",
      ] },
      { title: "Skills & Interests", items: [
        "Technical: presentation design, virtual collaboration platforms.",
        "Soft skills: bilingual communication, teaching and mentoring, event coordination.",
        "Interests: environmental science, dermatology, competitive golf.",
      ] },
    ],
  },

  /* ---------- ABOUT ISM ---------- */
  ism: {
    photo: "images/dna-helix.jpg",
    paragraphs: [
      "Independent Study & Mentorship (ISM) is a Frisco ISD program offered at every district high school. Students are selected through an application, a personal interview and teacher recommendations, then spend the year studying a career field of their choice.",
      "Over the year I build a research portfolio of journal and trade articles with written analyses, interview professionals in computational biology, and ask one of them to serve as my mentor. With their guidance I create an original product, document my progress through weekly reports and assessments, and give progressively longer presentations.",
      "The year ends at Final Presentation Night in late April, where I present my research and final product. My field is computational biology, and my product centers on predicting how the plant immune protein GBPL3 holds up under heat.",
    ],
    milestones: [
      ["Fall", "Career outlook, annotated bibliography, resume, professional interviews and the Professional Symposium"],
      ["Winter", "Topic proposal, Semester 1 research speech, display board and the Research Showcase at The Star (Jan 21)"],
      ["Spring", "Mentor visits, final product, Semester 2 research presentations and product log"],
      ["Finale", "Final Presentation Night (late April) and final reflection"],
    ],
  },

  /* ---------- BLOG ----------
     Newest post goes at the TOP of the list. To add a post, copy the
     example block below, paste it right after the "blog: [" line,
     remove the // at the start of each line, and fill it in.          */
  blog: [
    // {
    //   title: "First week in the lab",
    //   date: "Nov 16, 2026",
    //   image: "",                       // optional, e.g. "images/lab.jpg"
    //   paragraphs: [
    //     "What I did this week.",
    //     "What I learned and what comes next.",
    //   ],
    // },
  ],

  /* ---------- RESEARCH ---------- */
  research: {
    photo: "images/protein-structure.jpg",
    question: [
      "Which parts of the plant immune protein GBPL3 fall apart under heat, and what structural changes could keep it working?",
      "GBPL3 gathers into protective clusters (condensates) in the cell nucleus that switch on defense genes. At 28°C those clusters dissolve and the plant's immunity weakens. This project maps where the protein's flexible tail breaks down, predicts stabilizing mutations, and checks whether the pattern holds across wheat, barley, maize and other crops, with the aim of informing climate-resilient crops for Texas farmers.",
    ],
    method: [
      "Collect GBPL3 sequences for 11 plant species from UniProt and NCBI, including wheat and its wild relatives, barley, rice, maize, tomato, soybean and Arabidopsis.",
      "Pull AlphaFold structures and record per-residue confidence (pLDDT), focusing on the roughly 460-amino-acid tail at the end of the protein.",
      "Score how disordered and cluster-prone each tail is with FuzDrop and catGRANULE, then compare across species.",
      "Choose 10 to 20 point mutations in the tail, screen them with ESMFold, and simulate the top candidates at rising temperatures with CALVADOS.",
      "All AI use (Claude, Gemini, AlphaFold, ESMFold, CALVADOS) is logged and disclosed, and key results are cross-checked a second way.",
    ],
    findings: [
      "Mapping GBPL3 across crops (Nov 2026): bread wheat has exactly one GBPL3 per subgenome, three copies in total, 98.9–99.9% identical. Copy number matches the number of genomes in every wheat relative, so the gene has been kept every time wheat's genomes merged.",
      "Ensembl's database lists no GBPL3 for wheat at all. My analysis reproduced Ensembl's results wherever it had data and filled in that gap.",
      "The Arabidopsis GBPL family does not transfer directly to crops: GBPL1 had no counterpart in any crop checked.",
      "Limitations: all results are computer predictions with no wet-lab confirmation, and AlphaFold is least confident in disordered regions, which is exactly where GBPL3's tail sits.",
    ],
    sources: [
      "Kim, J.H. et al. (2022). Increasing the resilience of plant immunity to a warming climate. Nature 607, 339–344. doi:10.1038/s41586-022-04902-y",
      "Huang, S. et al. (2021). A phase-separated nuclear GBPL circuit controls immunity in plants. Nature 594, 424–429. doi:10.1038/s41586-021-03572-6",
      "Jumper, J. et al. (2021). Highly accurate protein structure prediction with AlphaFold. Nature 596, 583–589. doi:10.1038/s41586-021-03819-2",
      "Lin, Z. et al. (2023). Evolutionary-scale prediction of atomic-level protein structure with a language model. Science 379, 1123–1130. doi:10.1126/science.ade2574",
      "Tesei, G. et al. (2021). Accurate model of liquid-liquid phase behavior of intrinsically disordered proteins from optimization of single-chain properties. PNAS 118, e2111696118. doi:10.1073/pnas.2111696118",
    ],
  },

  /* ---------- MENTOR ---------- */
  mentor: {
    photo: "images/canopy-oak.webp",
    paragraphs: [
      "Potential mentor: I'm currently reaching out to professionals in computational biology and plant science. This page will introduce my mentor once the partnership is confirmed.",
    ],
    facts: [
      ["Name", "Potential mentor"],
      ["Role", ""],
      ["Institution", ""],
      ["Field", ""],
    ],
  },

  /* ---------- PROJECTS ----------
     type must be one of: "research", "field", "writing"
     (these match the filter buttons on the page).                     */
  projects: [
    // {
    //   title: "Project title",
    //   type: "research",
    //   text: "One or two sentences on what it is and what you did.",
    //   image: "",                       // optional
    //   link: "",                        // optional, e.g. "https://..."
    // },
  ],

  projectsPhoto: "images/canopy-pines.webp",
  blogPhoto: "images/gene-microarray.jpg",
};
