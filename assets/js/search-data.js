// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Coursework projects, research and competition work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Education, experience, and skills.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-activities",
          title: "activities",
          description: "Teaching assistantships and other academic activities.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/activities/";
          },
        },{id: "post-quantum-reservoir-computing-for-credit-card-fraud-detection",
        
          title: "Quantum reservoir computing for credit-card fraud detection",
        
        description: "Joint Interdisciplinary Project with Quobly",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/jip-quantum-reservoir-computing/";
          
        },
      },{id: "projects-hack-the-world-s",
          title: 'Hack the World(s)',
          description: "Learning the latent dynamics of physical fields with V-JEPA",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hack-the-worlds/";
            },},{id: "projects-learning-graph-invariants-with-pqcs",
          title: 'Learning Graph Invariants with PQCs',
          description: "Mini-project for the Applied Quantum Algorithms course (Leiden, Q3–Q4 2025–26)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/inductive-bias-pqc/";
            },},{id: "projects-quantum-reservoir-computing-for-fraud-detection",
          title: 'Quantum Reservoir Computing for Fraud Detection',
          description: "Joint Interdisciplinary Project with Quobly (Delft, Q1 2026–27)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/jip-quantum-reservoir-computing/";
            },},{id: "projects-layer-vqe",
          title: 'Layer VQE',
          description: "Mini-project for the Applied Quantum Algorithms course (Delft, Q3–Q4 2025–26)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/layer-vqe/";
            },},{id: "projects-mbqc-and-the-zx-calculus",
          title: 'MBQC and the ZX-Calculus',
          description: "Parcours Recherche at Centre INRIA de Nancy, on measurement-based quantum computing and the ZX-calculus",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mbqc-zx-calculus/";
            },},{id: "projects-pushquantum-hackathon",
          title: 'PushQuantum Hackathon',
          description: "Scaling multi-period portfolio optimisation to 36,165 binary variables",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pushquantum-hackathon/";
            },},{id: "projects-quantum-gan-for-bars-and-stripes",
          title: 'Quantum GAN for Bars-and-Stripes',
          description: "Final project for the Quantum Computation and Quantum Programming course (Leiden, Q2 2025–26)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/qgan/";
            },},{id: "projects-quantum-defense-hackathon",
          title: 'Quantum Defense Hackathon',
          description: "Sizing post-quantum key exchange for narrow military links",
          section: "Projects",handler: () => {
              window.location.href = "/projects/quomms-quantum-defense/";
            },},{id: "projects-svm-based-face-detection",
          title: 'SVM-Based Face Detection',
          description: "TIPE research project at Lycée Saint-Louis, on support vector machines for face detection",
          section: "Projects",handler: () => {
              window.location.href = "/projects/svm-face-detection/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%75%6C%65%73%64%75%70%6F%6E%74%30%32@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Jules02", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jules-dupont-0b5b9021a", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
