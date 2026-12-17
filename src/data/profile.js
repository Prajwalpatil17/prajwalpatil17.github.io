// All website content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Prajwal Patil',
  initials: 'PP',
  title: 'Data Analyst',
  roles: ['Data Analyst', 'Business Analyst', 'MIS Executive', 'Power BI Developer'],
  tagline: 'I turn raw data into clear business insights with SQL, Excel, Power BI and Python.',
  email: 'prajwalrpatil17@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Open to full-time opportunities | On-site | Hybrid | Remote',
  github: 'https://github.com/Prajwalpatil17',
  linkedin: 'https://www.linkedin.com/in/prajwalpatil17',
  // File lives at public/resume.pdf. Set resume to null to hide the download buttons.
  resume: '/resume.pdf',
  resumeFileName: 'Prajwal_Patil_Data_Analyst_Resume.pdf',
}

export const about = [
  "I'm a Data Analyst who cleans, analyses and interprets structured data to answer business questions. I've worked with sales, customer and operational datasets, from querying them in MySQL to preparing them in Python.",
  'I build interactive dashboards that track KPIs and surface trends, and turn the findings into clear, actionable recommendations. I enjoy solving business problems with data and making reporting faster and more reliable.',
]

export const openRoles = ['Data Analyst', 'Business Analyst', 'MIS Executive']

export const techStack = ['MySQL', 'Microsoft Excel', 'Power BI', 'Python', 'Pandas', 'NumPy']

export const process = [
  { title: 'Collect & Clean', text: 'Prepare raw data with SQL, Python and Power Query' },
  { title: 'Analyse', text: 'EDA, joins, CTEs and window functions to find patterns' },
  { title: 'Visualise', text: 'Interactive Power BI and Excel dashboards with DAX' },
  { title: 'Recommend', text: 'Turn KPIs and trends into actionable insights' },
]

// Techniques shown under the tool tiles on the Skills page (tools themselves are in coreSkills).
// icon keys map to react-icons in Skills.jsx
export const skillGroups = [
  { title: 'SQL Analysis', icon: 'db', items: ['Joins, Subqueries & CTEs', 'Window Functions', 'Aggregations'] },
  { title: 'BI & Reporting', icon: 'bi', items: ['Power Query', 'Data Visualization', 'PivotTables', 'KPI Reporting'] },
  { title: 'Analytical Skills', icon: 'brain', items: ['Data Cleaning & Validation', 'Exploratory Data Analysis', 'Trend Analysis', 'Problem Solving'] },
]

// Core skills shown as icon tiles on the Skills page, each with what it's used for.
export const coreSkills = [
  { name: 'MySQL', use: 'Data extraction, querying & aggregation' },
  { name: 'SQL', use: 'Joins, subqueries, CTEs & window functions' },
  { name: 'Microsoft Excel', use: 'Advanced Excel, PivotTables & KPI reports' },
  { name: 'Power BI', use: 'Interactive dashboards & reports' },
  { name: 'Python', use: 'Data manipulation & exploratory analysis' },
  { name: 'Pandas', use: 'Data cleaning & transformation' },
  { name: 'NumPy', use: 'Numerical computing' },
  { name: 'DAX', use: 'Measures & calculated KPIs' },
  { name: 'Git', use: 'Version control' },
  { name: 'Jupyter Notebook', use: 'Analysis notebooks' },
]

export const projectsIntro = 'Data cleaning, SQL analysis and dashboard projects built on real-world datasets.'

export const projects = [
  {
    title: 'Customer Shopping Behavior Analysis',
    summary: 'Purchasing patterns, customer segments and sales trends across 3,900+ shopping records.',
    points: [
      'Analysed 3,900+ customer shopping records to identify purchasing patterns, customer segments, and sales trends.',
      'Cleaned and preprocessed data using Python (Pandas), handling missing values and duplicate records to improve data quality.',
      'Used MySQL to perform data analysis through SQL queries, aggregations, joins, and customer segmentation.',
      'Developed an interactive Power BI dashboard to track revenue, customer behaviour, and product performance.',
      'Generated actionable insights to understand customer preferences and purchasing trends.',
    ],
    tags: ['Python', 'MySQL', 'Power BI', 'Pandas', 'SQLAlchemy'],
    github: 'https://github.com/Prajwalpatil17/customer_shopping_behavior_analysis',
    art: 'bars',
    featured: true,
  },
  {
    title: 'Logistics & Delivery Performance Analysis',
    summary: 'Delivery performance, shipment delays and transport costs across 1,000+ shipments.',
    points: [
      'Analysed 1,000+ shipment records to evaluate delivery performance, shipment statuses, and transportation costs.',
      'Used MySQL to manage relational tables and retrieve data using SQL queries and table relationships.',
      'Applied Excel Power Query to merge datasets, clean data, and calculate shipment delay days.',
      'Created PivotTables and an interactive Excel dashboard to monitor key KPIs, including delivery rate, delayed shipments, and transportation cost per shipment.',
      'Evaluated city-wise and executive-wise delivery performance to identify operational trends and delays.',
    ],
    tags: ['MySQL', 'Advanced Excel', 'Power Query', 'PivotTables', 'Excel Dashboard'],
    github: 'https://github.com/Prajwalpatil17/Logistics-Delivery-Performance-Dashboard-',
    art: 'line',
    featured: true,
  },
]

export const contactIntro = "Have a role or project in mind? I'd love to hear from you."

export const connectText = 'See my work on GitHub or connect on LinkedIn.'
