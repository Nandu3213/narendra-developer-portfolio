const env = import.meta.env

export const bundledResumePath = '/resume.pdf'

export const profile = {
  name: 'Narendra Medarametla',
  github: 'https://github.com/Nandu3213',
  linkedin: env.VITE_LINKEDIN_URL?.trim() || '',
  email: env.VITE_CONTACT_EMAIL?.trim() || '',
  resumePath: env.VITE_RESUME_PATH?.trim() || bundledResumePath,
  education: [
    {
      degree: 'B.Tech — Computer Science and Engineering',
      institution: 'Narasaraopeta Engineering College',
      period: '2024–2027',
      score: 'CGPA: 7.60/10',
    },
    {
      degree: 'Diploma — Electrical & Electronics Engineering',
      institution: 'MPRM Polytechnic',
      period: '2020–2023',
      score: 'Percentage: 66%',
    },
  ],
}

export const experience = [
  {
    role: 'AI Automation & Agent Engineering Intern',
    organization: 'Datavalley India Pvt. Ltd. (in collaboration with APSCHE)',
    period: 'June 2026 – July 2026',
    location: 'Remote',
    contributions: [
      'Built AI-driven automation workflows using n8n.',
      'Integrated APIs and services to streamline repetitive tasks.',
      'Applied prompt engineering techniques to refine AI agent behavior.',
      'Worked with Generative AI and agent-based automation.',
    ],
  },
]

export const certifications = [
  { title: 'Google Cloud Generative AI', detail: '45-hour course · 22 skill badges' },
  { title: 'AI Automation Workshop', detail: '10000 Coders' },
  { title: 'HacXLerate 2026', detail: 'Round 1 Participation' },
  { title: 'Internet of Things', detail: 'NPTEL' },
  { title: 'Python Programming Certificate' },
  { title: 'SQL for Beginners' },
]

export const skillGroups = [
  { id: 'programming', title: 'Programming', skills: ['Python', 'Java', 'C', 'SQL'] },
  { id: 'ml', title: 'AI & Machine Learning', skills: ['Scikit-learn', 'Random Forest', 'XGBoost', 'SHAP', 'Generative AI', 'RAG', 'LangChain', 'FastEmbed'] },
  { id: 'backend', title: 'Backend & Databases', skills: ['FastAPI', 'REST APIs', 'MySQL', 'SQLite', 'PostgreSQL', 'Supabase', 'pgvector'] },
  { id: 'deployment', title: 'Development & Deployment', skills: ['Git', 'GitHub', 'Streamlit', 'Render', 'VS Code'] },
  { id: 'automation', title: 'AI Automation', skills: ['n8n', 'AI Agents', 'Prompt Engineering', 'Automation Workflows'] },
]

export const systemLayers = [
  { key: 'data', name: 'Data', description: 'I start with the problem’s inputs, from equipment sensor readings to course documents.' },
  { key: 'intelligence', name: 'Intelligence', description: 'I use machine learning or retrieval-augmented generation to turn inputs into predictions or sourced answers.' },
  { key: 'delivery', name: 'Delivery', description: 'I make results usable through APIs and interfaces, with persistent history where the workflow needs it.' },
]

export const projects = [
  {
    id: 'predictive-maintenance',
    kind: 'maintenance',
    category: 'Machine learning · Industrial analytics',
    title: 'Predictive Maintenance System',
    description: 'An end-to-end machine learning application for assessing equipment failure risk and making predictions explainable.',
    challenge: 'A maintenance team needs to know which readings deserve closer attention and what contributed to a high-risk prediction. I built a prototype that brings failure classification, anomaly detection and explanation into one workflow.',
    approach: 'I trained Random Forest and XGBoost classifiers with the AI4I 2020 dataset, a synthetic industrial benchmark containing 10,000 records. The FastAPI backend serves predictions, and SQLite keeps prediction history available for review.',
    features: [
      'Random Forest and XGBoost failure classification',
      'SHAP explanations of model feature contributions',
      'Isolation Forest anomaly detection',
      'Sensor monitoring dashboard and maintenance recommendations',
      'FastAPI prediction API and persistent SQLite history',
      'Downloadable PDF prediction reports',
    ],
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'FastAPI', 'SQLite'],
    highlights: [
      { value: '99.47%', label: 'Accuracy' },
      { value: '0.965', label: 'ROC-AUC' },
      { value: '0.840', label: 'F1-score' },
      { value: '72.4%', label: 'Failure recall' },
    ],
    architecture: [
      { title: 'Sensor inputs', icon: 'activity', detail: 'The dashboard collects equipment readings. The AI4I 2020 benchmark supplies labeled examples for training and evaluation.' },
      { title: 'FastAPI', icon: 'server', detail: 'The backend accepts sensor readings, prepares model inputs and returns prediction results to the dashboard.' },
      { title: 'Risk models', icon: 'brain', detail: 'Random Forest and XGBoost estimate failure risk. Isolation Forest flags unusual readings, and SHAP explains feature contributions.' },
      { title: 'Results', icon: 'report', detail: 'The dashboard presents risk and maintenance recommendations. SQLite stores prediction history, and the user can download a PDF report.' },
    ],
    screenshots: [
      {
        src: '/assets/maintenance-dashboard.webp',
        alt: 'The live maintenance dashboard with the sensor input form beside the failure-risk panel.',
        caption: 'Predictive Maintenance dashboard',
        width: 1172,
        height: 711,
      },
    ],
    demo: 'https://predictive-maintenance-system-t7y6.onrender.com/',
    github: 'https://github.com/Nandu3213/Predictive-Maintenance-System',
  },
  {
    id: 'campusmind',
    kind: 'rag',
    category: 'Generative AI · Retrieval systems',
    title: 'CampusMind AI',
    description: 'A RAG-powered learning assistant that answers questions from course material and shows where its answers come from.',
    challenge: 'Study notes often span multiple documents. I built CampusMind AI to make those documents searchable and to give students a way to trace answers back to their material.',
    approach: 'FastEmbed creates vector embeddings for document chunks and questions. Supabase pgvector retrieves semantically similar passages, and Google Gemini uses those passages to generate a source-referenced response.',
    features: [
      'Document-based question answering with source references',
      'Google Gemini generation and semantic retrieval using FastEmbed',
      'Supabase pgvector storage and similarity search',
      'AI-generated smart notes, quizzes and flashcards',
      'Persistent conversation workspace',
      'Streamlit Community Cloud deployment',
    ],
    stack: ['Python', 'RAG', 'Google Gemini', 'FastEmbed', 'Supabase', 'pgvector', 'Streamlit'],
    architecture: [
      { title: 'Documents', icon: 'files', detail: 'Uploaded course documents are split into chunks and indexed with source and page metadata.' },
      { title: 'FastEmbed', icon: 'layers', detail: 'FastEmbed encodes document chunks during indexing and encodes the question at query time into the same vector space.' },
      { title: 'pgvector', icon: 'database', detail: 'Supabase pgvector matches the question vector to relevant stored chunks and returns their text with source metadata.' },
      { title: 'Gemini', icon: 'brain', detail: 'Google Gemini receives the question and the retrieved material as context for the answer.' },
      { title: 'Cited answer', icon: 'report', detail: 'Streamlit presents the answer with source references. The persistent workspace retains conversations for later study.' },
    ],
    demo: 'https://campusmind-ai-mr8mibxmbdhba5bhaofous.streamlit.app/',
    github: 'https://github.com/Nandu3213/CampusMind-AI',
  },
]

export const engineeringLogs = [
  {
    id: 'fastapi-mysql',
    number: '01',
    title: 'FastAPI × MySQL',
    summary: 'Connecting a REST API to MySQL, retrieving employee records by ID, and troubleshooting a Windows database driver.',
    tags: ['FastAPI', 'MySQL', 'PyMySQL'],
    sections: [
      {
        title: 'From URL to database row',
        text: 'I built a FastAPI GET endpoint that takes an employee ID from the URL. PyMySQL connects to the database, and the cursor retrieves the matching record from the employee table.',
      },
      {
        title: 'SQL parameters and missing records',
        text: 'I passed the employee ID as a bound parameter, so the driver handles it as a value. The endpoint raises an HTTP 404 with FastAPI’s HTTPException when no row matches and closes the connection in a finally block.',
        code: 'cursor.execute("SELECT * FROM emp WHERE eid = %s", (eid,))\nrecord = cursor.fetchone()\nif record is None:\n    raise HTTPException(status_code=404, detail="Employee not found")',
      },
      {
        title: 'Driver troubleshooting',
        text: 'The first attempt hit a missing MySQLdb module. Installing mysqlclient led to a DLL load failure on Windows. I switched to PyMySQL and confirmed the MySQL connection before testing record retrieval through FastAPI.',
      },
    ],
  },
]
