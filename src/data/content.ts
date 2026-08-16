// All copy on this site is sourced directly from Ahmed's CV — no placeholder content.

export const profile = {
  name: "Ahmed Reda Adda Abbou",
  role: "Data Analyst",
  location: "Moscow, Russia",
  email: "ahmed.addaabbou@gmail.com",
  phone: "+7 999 113-37-24",
  github: "https://github.com/ahmedaddaabbou-boop",
  githubHandle: "ahmedaddaabbou-boop",
  summary:
    "Data analyst with an MSc in Applied Mathematics and a portfolio of end-to-end analytical projects in Python and SQL. I clean and join messy multi-table datasets, select and apply appropriate statistical tests, engineer behavioural features, and translate findings into prioritised business recommendations. Experienced in PostgreSQL relational and analytical data modelling. Currently completing an MSc in Big Data Systems Analytics in Moscow.",
  targeting: "Targeting a Data Analyst or Junior Data Analyst role.",
} as const

export const heroStats = [
  { value: "5", label: "Published analyses" },
  { value: "2", label: "Research publications" },
  { value: "3", label: "Degrees earned / in progress" },
] as const

export const languages = [
  { code: "AR", label: "Arabic", level: "native" },
  { code: "EN", label: "English", level: "C1" },
  { code: "RU", label: "Russian", level: "B2" },
  { code: "FR", label: "French", level: "B2" },
] as const

export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming & Analysis",
    items: ["Python", "pandas", "NumPy", "SciPy", "pingouin", "Jupyter Notebook", "Google Colab"],
  },
  {
    title: "SQL & Databases",
    items: [
      "SQL",
      "PostgreSQL",
      "JOIN",
      "GROUP BY",
      "CTEs",
      "Window Functions",
      "Relational Schema Design",
      "3NF Normalisation",
      "Data Vault Modelling",
    ],
  },
  {
    title: "Statistics",
    items: [
      "Hypothesis Testing",
      "Mann-Whitney U",
      "Kruskal-Wallis",
      "Shapiro-Wilk",
      "Non-parametric Methods",
      "Distribution Analysis",
      "Statistical Inference",
      "Descriptive Statistics",
      "Probability",
      "Regression",
      "Optimisation",
      "Linear Algebra",
    ],
  },
  {
    title: "Data Preparation",
    items: ["Data Cleaning", "Missing-Value Handling", "Multi-Table Joins", "Feature Engineering", "EDA"],
  },
  {
    title: "Visualisation & Reporting",
    items: ["matplotlib", "seaborn", "KPI Definition", "Dashboard Design", "Excel", "Power BI"],
  },
  {
    title: "Tools & Environments",
    items: ["Git", "GitHub", "Windows", "Linux (working knowledge)"],
  },
]

export type Project = {
  slug: string
  title: string
  subtitle: string
  repo: string
  stat: string
  tags: string[]
  bullets: string[]
}

export const projects: Project[] = [
  {
    slug: "hr-attrition-powerbi-analysis",
    title: "HR Attrition Analysis — Power BI Dashboard",
    subtitle: "Power BI, Power Query, DAX",
    repo: "https://github.com/ahmedaddaabbou-boop/hr-attrition-powerbi-analysis",
    stat: "233 dismissals",
    tags: ["Power BI", "Power Query", "DAX"],
    bullets: [
      "Cleaned and modelled 2017–2018 employee dismissal records in Power Query (header promotion, type conversion, custom date columns) into a DAX-driven data model for HR analytics.",
      "Built a multi-page interactive Power BI dashboard covering 233 dismissals: trend over time, a 10-category reason breakdown, and an employer- vs employee-initiated split (61 vs 172), with slicers across year, tenure, department, category and role for drill-down.",
      "Extended the analysis into a forecasting write-up applying Power BI's built-in trend forecasting methods to the same dataset.",
    ],
  },
  {
    slug: "fitly-churn-analysis",
    title: "Subscriber Churn Analysis — Fit.ly",
    subtitle: "Python, pandas, SciPy, pingouin",
    repo: "https://github.com/ahmedaddaabbou-boop/fitly-churn-analysis",
    stat: "400 subscribers",
    tags: ["Python", "pandas", "SciPy", "pingouin"],
    bullets: [
      "Cleaned and joined three raw source tables (account records, support tickets, in-app event logs) covering 400 subscribers, resolving ~40% missing churn-status values and inconsistent placeholder codes before analysis.",
      "Tested distributional assumptions using Shapiro-Wilk and applied non-parametric Kruskal-Wallis tests, establishing that churned users waited roughly 3x longer for support resolution (~18h vs ~7h median, H = 486) — the strongest signal in the dataset.",
      "Engineered per-user engagement features (event counts, active days, engagement quartiles) from raw activity logs; identified lowest-quartile users churning at ~40% against a 28.5% baseline, versus 4–6% in top quartiles.",
      "Defined a Monthly Churn Rate KPI segmented by plan and engagement quartile with baseline and quarterly target, and delivered four prioritised recommendations with a leadership presentation script.",
    ],
  },
  {
    slug: "hospital-data-warehouse-modeling",
    title: "Hospital Emergency Department Database — Dual Modelling",
    subtitle: "PostgreSQL",
    repo: "https://github.com/ahmedaddaabbou-boop/hospital-data-warehouse-modeling",
    stat: "2 methodologies",
    tags: ["PostgreSQL", "SQL", "Data Modelling"],
    bullets: [
      "Designed and implemented the same clinical domain in two methodologies: a 3NF transactional schema (6 normalised tables with PK/FK constraints) and a Data Vault analytical model built from hubs, links and satellites.",
      "Implemented full attribute historisation via composite (hub_key, load_date) keys and record_source audit columns, enabling point-in-time reconstruction without overwriting prior records.",
      "Wrote multi-level JOIN queries retrieving current-state records across satellite tables; documented OLTP versus data warehouse trade-offs across redundancy, history, and query complexity.",
    ],
  },
  {
    slug: "oldest-business-sql-analysis",
    title: "World's Oldest Businesses — SQL Analysis",
    subtitle: "PostgreSQL",
    repo: "https://github.com/ahmedaddaabbou-boop/oldest-business-sql-analysis",
    stat: "Oldest: 578 AD",
    tags: ["PostgreSQL", "SQL", "CTEs", "Window Functions"],
    bullets: [
      "Modelled a four-table relational schema and wrote analytical queries using CTEs, window functions (ROW_NUMBER() OVER) and multi-table joins to identify the oldest business per continent.",
      "Quantified data coverage gaps by continent across a primary and supplementary source table, and ranked longest-surviving business categories; verified all queries end-to-end against the loaded dataset.",
    ],
  },
  {
    slug: "soccer-goals-hypothesis-test",
    title: "FIFA World Cup Goal Distribution — Hypothesis Test",
    subtitle: "Python, SciPy, pingouin",
    repo: "https://github.com/ahmedaddaabbou-boop/soccer-goals-hypothesis-test",
    stat: "p ≈ 0.0051",
    tags: ["Python", "SciPy", "pingouin"],
    bullets: [
      "Formulated a one-sided hypothesis test at α = 0.01 comparing goals per match across two competitions; rejected the normality assumption from distribution inspection and selected the Mann-Whitney U test accordingly.",
      "Cross-validated the result across two independent implementations (pingouin and SciPy) for p ≈ 0.0051, rejecting the null hypothesis on 584 matches (384 men's + 200 women's).",
    ],
  },
]

export type ExperienceItem = {
  kind: "publication" | "certification"
  title: string
  meta: string
  description?: string
}

export const experienceItems: ExperienceItem[] = [
  {
    kind: "publication",
    title:
      "Calibration-Free Multi-Camera Fusion for Threat Detection in Video Surveillance Systems: A Conceptual Deep Learning Architecture",
    meta: "Young Scientist, No. 14 (617), pp. 3–8 · April 2026",
  },
  {
    kind: "publication",
    title: "City-Scale Threat Trajectory Aggregation Across Heterogeneous Camera Networks",
    meta: 'Proceedings of the 122nd International Scientific Conference "Research of Young Scientists", Kazan · April 2026',
  },
  {
    kind: "certification",
    title: "Data Analyst",
    meta: "DataCamp",
  },
  {
    kind: "certification",
    title: "Python 3 Programming Specialization",
    meta: "University of Michigan · Coursera",
  },
]

export type EducationItem = {
  degree: string
  institution: string
  period: string
  detail: string
}

export const educationItems: EducationItem[] = [
  {
    degree: "MSc, Big Data Systems Analytics",
    institution: "Moscow Polytechnic University, Moscow",
    period: "2025–2027 (expected)",
    detail: "Big data infrastructure, distributed systems, ML pipelines, statistical modelling",
  },
  {
    degree: "MSc, Applied Mathematics",
    institution: "Mohamed Boudiaf University of Science and Technology (USTO-MB), Algeria",
    period: "2024",
    detail: "Numerical analysis, optimisation, probability theory, mathematical modelling",
  },
  {
    degree: "BSc, Theoretical Mathematics",
    institution: "Houari Boumediene University of Science and Technology (USTHB), Algeria",
    period: "2022",
    detail: "Mathematical analysis, linear algebra, discrete mathematics, statistics",
  },
]
