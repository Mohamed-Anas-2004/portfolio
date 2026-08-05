export const site = {
  name: "Mohamed Anas M",
  shortName: "Anas",
  title: "Data Analyst · Machine Learning",
  location: "Chennai, Tamil Nadu, India",
  email: "mohamedmohamed14659@gmail.com",
  phone: "+91 7094567932",
  linkedin: "https://www.linkedin.com/in/mohamed-anas-m-085049282/",
  resumePath: "/resume/Mohamed_Anas_M_Data_Analyst_Resume.pdf",
  headshot: "/images/headshot.jpg",
  siteUrl: "https://mohamedanas.dev",
} as const;

export const hero = {
  eyebrow: "Data Analyst · AI & Data Science",
  headlineLines: ["I turn messy data into", "answers people can act on."],
  subhead:
    "I’m a data analyst with a B.Tech in AI & Data Science. I clean up raw data, find what it’s actually saying, and build models and dashboards that help people make faster decisions.",
  primaryCta: { label: "Download résumé", href: site.resumePath },
  secondaryCta: { label: "See my work", href: "#work" },
  credibility: [
    { label: "Published research", value: "IJERT journal", hint: "Apr 2026" },
    { label: "Forecast accuracy", value: "88.7%", hint: "on real stock data" },
    { label: "Core tools", value: "Python · SQL", hint: "+ Power BI" },
  ],
} as const;

export const proof = [
  {
    label: "Published research",
    value: 15,
    prefix: "IJERT Vol. ",
    suffix: "",
    decimals: 0,
    detail:
      "Co-wrote a peer-reviewed paper — reviewed and accepted by an academic journal.",
  },
  {
    label: "Prediction accuracy",
    value: 88.7,
    prefix: "",
    suffix: "%",
    decimals: 1,
    detail:
      "My forecasting model beat four standard industry methods on the same data.",
  },
  {
    label: "Internships completed",
    value: 2,
    prefix: "",
    suffix: " roles",
    decimals: 0,
    detail: "Hands-on data analysis and Python development, both remote.",
  },
  {
    label: "Google AI training",
    value: 5,
    prefix: "",
    suffix: "-day",
    decimals: 0,
    detail:
      "Intensive course on building and testing AI agents, run by Google on Kaggle.",
  },
] as const;

export const projects = [
  {
    id: "hs-transtcn",
    featured: true,
    title: "HS-TransTCN",
    subtitle: "A smarter way to forecast prices several days ahead",
    plain:
      "Most forecasting tools get less accurate the further ahead they predict. I helped build one that adjusts its own strategy depending on how far out it’s looking — and it beat four widely used methods.",
    type: "Research · Peer-reviewed",
    date: "Published Apr 2026",
    situation:
      "Predicting a price one day out and predicting it ten days out are genuinely different problems. Most models use a single strategy for both, so accuracy drops off the further ahead you look.",
    role: "Co-author & implementer",
    contribution:
      "I helped design and build a model that combines two proven AI techniques and adds a “gate” that learns how much to trust each one, depending on how far into the future it’s predicting.",
    approach: [
      {
        step: "Combined two AI approaches",
        detail:
          "A Transformer (good at spotting broad patterns) plus a Temporal Convolutional Network (good at recent, local detail).",
      },
      {
        step: "Added a learnable horizon gate",
        detail:
          "The model decides for itself which approach to lean on for near-term versus far-out predictions.",
      },
      {
        step: "Trained and tested on real market data",
        detail:
          "Built end-to-end in PyTorch using genuine Apple (AAPL) stock data pulled from the Yahoo Finance API.",
      },
      {
        step: "Shipped an interactive dashboard",
        detail:
          "A Streamlit app where anyone can run forecasts and change the time window themselves — not just a notebook.",
      },
    ],
    result:
      "The model reached 88.7% accuracy with an average error of 16.2 — beating ARIMA, LSTM, TCN, and a standalone Transformer, the four standard approaches we compared against. The work was peer-reviewed and published in the International Journal of Engineering Research & Technology (IJERT), Vol. 15, Issue 04.",
    metrics: [
      { label: "Accuracy", value: 88.7, suffix: "%", decimals: 1, plain: "Higher is better" },
      { label: "MAE", value: 16.2, suffix: "", decimals: 1, plain: "Average error — lower is better" },
      { label: "RMSE", value: 21.9, suffix: "", decimals: 1, plain: "Penalises big misses — lower is better" },
    ],
    tools: ["PyTorch", "Transformer", "TCN", "Yahoo Finance API", "Streamlit"],
    href: "/work/hs-transtcn",
    visualLabel: "Fig. 01 — Forecast model",
  },
  {
    id: "house-price",
    featured: false,
    title: "House Price Prediction",
    subtitle: "Estimating property prices from their features",
    plain:
      "A model that predicts what a house should sell for, based on its characteristics — built so you can see exactly why it made each estimate.",
    type: "Machine Learning",
    date: "Dec 2024",
    situation:
      "I wanted a transparent, explainable baseline for price estimation rather than a black box no one could question.",
    role: "Solo builder",
    contribution:
      "Built the full pipeline — cleaning the data, choosing which features mattered, training the model, and testing it honestly on data it had never seen.",
    approach: [],
    result:
      "A working prediction model on real housing data, and a solid grounding in the regression techniques used across analytics roles.",
    metrics: [],
    tools: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    href: null,
    visualLabel: "Fig. 02 — Price model",
  },
  {
    id: "nextgen-analytics",
    featured: false,
    title: "Turning Raw Data into Dashboards",
    subtitle: "Data Analyst internship at Nextgen Software Solutions",
    plain:
      "Took messy business data nobody could read, cleaned it up, and turned it into dashboards the team could actually use to make decisions.",
    type: "Internship",
    date: "Aug – Oct 2024",
    situation:
      "Raw operational data was sitting unused because it was too messy and too scattered for anyone to draw conclusions from.",
    role: "Data Analyst Intern",
    contribution:
      "Cleaned and analysed the data using Python, Excel, MySQL, and Power BI, then built dashboards that made the trends obvious at a glance.",
    approach: [],
    result:
      "Faster, clearer reporting — and decisions backed by evidence instead of guesswork.",
    metrics: [],
    tools: ["Python", "Pandas", "MySQL", "Power BI", "Excel"],
    href: null,
    visualLabel: "Fig. 03 — Insight pipeline",
  },
] as const;

export const experience = [
  {
    role: "Python Development Intern",
    org: "Cognifyz Technologies",
    location: "Remote",
    dates: "Aug 2025 – Sep 2025",
    summary:
      "One month building and testing Python applications alongside a technical team.",
    bullets: [
      "Wrote and tested Python scripts and applications, sharpening the programming and debugging skills that data work depends on.",
      "Worked with the technical team to deliver assigned tasks on deadline.",
      "Improved code quality by applying structured problem-solving to unfamiliar assignments.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Nextgen Software Solutions",
    location: "Remote",
    dates: "Aug 2024 – Oct 2024",
    summary:
      "Three months turning raw business data into dashboards and insight.",
    bullets: [
      "Analysed raw datasets with Python, Excel, MySQL, and Power BI to find insights the business could act on.",
      "Built dashboards and visualisations that made trends easy to read at a glance.",
      "Cleaned and reshaped data so later analysis could be trusted.",
      "Streamlined reporting workflows, cutting the time it took to produce insight.",
    ],
  },
] as const;

export const expertise = [
  {
    title: "Finding the story in data",
    body: "Taking raw, messy datasets and working out what they actually mean — then saying it in plain language.",
    items: [
      "Cleaning & reshaping messy data",
      "Exploratory analysis (Pandas, NumPy, SciPy)",
      "Statistical modelling & reporting",
    ],
  },
  {
    title: "Building predictive models",
    body: "Models that forecast what happens next — and honest testing to prove they actually work.",
    items: [
      "Regression, classification, clustering",
      "Scikit-Learn & PyTorch",
      "Rigorous train/test evaluation",
    ],
  },
  {
    title: "Dashboards & visualisation",
    body: "Turning findings into visuals a manager can understand in under a minute, without a data background.",
    items: [
      "Power BI & Excel dashboards",
      "Matplotlib, Seaborn, Streamlit",
      "Tableau (working familiarity)",
    ],
  },
  {
    title: "Databases & automation",
    body: "Getting data out of systems reliably, and automating the repetitive parts with Python.",
    items: [
      "MySQL & query writing",
      "Python (advanced), SQL, Java (basic)",
      "Git / GitHub, Jupyter, Google Colab",
    ],
  },
] as const;

export const about = {
  lead: "I like problems that leave a trail of numbers and a question worth answering.",
  paragraphs: [
    "I studied Artificial Intelligence & Data Science (B.Tech) at Dhanalakshmi Srinivasan University from 2022 to 2026. Day to day, my job is simple to describe: take data nobody can read yet, work out what it’s telling us, and hand back something a person can decide with.",
    "The thread running through my work is forecasting. It shows up in HS-TransTCN — the peer-reviewed model I co-authored for predicting prices several days ahead — and in my internship at Nextgen Software Solutions, where I turned raw business data into dashboards the team relied on.",
    "Most recently I completed Google’s 5-Day AI Agents Intensive on Kaggle, which covered how to build AI agents and, just as importantly, how to monitor and measure whether they’re actually working. I’m now looking for a full-time data analyst or junior machine-learning role.",
  ],
  focus: [
    "Forecasting & predictive analytics",
    "Dashboards & clear communication",
    "Python-first analysis workflows",
    "Testing & monitoring AI systems",
  ],
} as const;

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Artificial Intelligence & Data Science",
  school: "Dhanalakshmi Srinivasan University",
  place: "Samayapuram, Trichy, Tamil Nadu",
  dates: "Sep 2022 – Jun 2026",
} as const;

export const certifications = [
  {
    name: "Data Analysis Using Python",
    issuer: "IBM",
    date: "Mar 2023",
    note: "Credly-verified credential",
  },
  {
    name: "Data Analysis with Python (DA0101EN)",
    issuer: "IBM Developer Skills Network / Cognitive Class",
    date: "Feb 2023",
    note: null,
  },
  {
    name: "Python Development Internship",
    issuer: "Cognifyz Technologies",
    date: "Sep 2025",
    note: null,
  },
  {
    name: "5-Day AI Agents Intensive",
    issuer: "Google × Kaggle",
    date: "2025",
    note: "Building, testing and deploying AI agents",
  },
  {
    name: "Python Programming",
    issuer: "GreatLearning",
    date: null,
    note: null,
  },
  {
    name: "Data Science",
    issuer: "Nextfuture Technology",
    date: null,
    note: null,
  },
  {
    name: "Data Analytics",
    issuer: "Accenture",
    date: null,
    note: null,
  },
] as const;

export const activities = [
  "Seminar on Python, Android, and Flutter — IROHUB, Cochin (Jun 2024)",
  "Industrial visit to Spectrum Softtech Solutions, Kerala’s first private-sector IT park (Jun 2024)",
  "Knowledge Quiz Series on Electric Vehicles – XII — Karpagam College of Engineering (Oct 2023)",
  "AD ZAPPER — IETE Students’ Forum, Dhanalakshmi Srinivasan University (Jun 2023)",
] as const;

export const nav = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Skills", href: "/#expertise", id: "expertise" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
