// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-teaching",
          title: "Teaching",
          description: "I enjoy teaching and mentoring. Below are the courses I serve as a teaching assistant for.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-serving-as-a-teaching-assistant-for-ece-57000-artificial-intelligence-a-graduate-level-course-at-purdue-in-fall-2026",
          title: 'Serving as a Teaching Assistant for ECE 57000: Artificial Intelligence, a graduate-level course...',
          description: "",
          section: "News",},{id: "news-our-paper-early-bird-decoding-which-accelerates-diffusion-llm-inference-with-learnable-block-sizes-and-parallel-sampling-is-now-on-arxiv",
          title: 'Our paper Early-Bird Decoding, which accelerates diffusion LLM inference with learnable block sizes...',
          description: "",
          section: "News",},{id: "news-fluxserve-a-serving-engine-for-diffusion-language-models-i-contribute-to-is-now-open-source",
          title: 'FluxServe, a serving engine for diffusion language models I contribute to, is now...',
          description: "",
          section: "News",},{id: "news-our-paper-pocoattn-is-now-on-arxiv-training-free-sparse-attention-for-video-diffusion-transformers-with-up-to-4-1x-attention-and-2-0x-denoising-speedups",
          title: 'Our paper PoCoAttn is now on arXiv: training-free sparse attention for video diffusion...',
          description: "",
          section: "News",},{id: "news-our-paper-early-bird-decoding-has-been-accepted-to-iclr-2027",
          title: 'Our paper Early-Bird Decoding has been accepted to ICLR 2027.',
          description: "",
          section: "News",},{id: "news-our-paper-rosace-is-now-on-arxiv-serving-many-few-step-diffusion-models-on-one-multi-gpu-node-with-up-to-5-7x-the-load-of-the-strongest-baseline-at-80-slo-attainment",
          title: 'Our paper Rosace is now on arXiv: serving many few-step diffusion models on...',
          description: "",
          section: "News",},{id: "news-with-today-s-frontier-models-i-built-something-fun-outside-of-research-a-poker-game-and-turing-a-bot-i-trained-to-compete-on-chipzen-more-in-the-blog-post",
          title: 'With today’s frontier models, I built something fun outside of research: a poker...',
          description: "",
          section: "News",},{id: "projects-fluxserve",
          title: 'FluxServe',
          description: "A new paradigm for serving dLLMs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fluxserve/";
            },},{id: "projects-surpr-se-turing",
          title: 'Surpr!se Turing',
          description: "A bot that taught itself to play poker, and the table where you can meet it.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/surprise-poker/";
            },},{id: "teachings-ece-57000-artificial-intelligence",
          title: 'ECE 57000: Artificial Intelligence',
          description: "",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/ece57000-fall-2026.html";
            },},{id: "teachings-ece-57000-artificial-intelligence",
          title: 'ECE 57000: Artificial Intelligence',
          description: "",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/ece57000-spring-2027.html";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Meiling_Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%77%61%6E%67%37%33%39%35@%70%75%72%64%75%65.%65%64%75", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Af143GYAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/meiling0131", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/meiling-wang-343846332", "_blank");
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
