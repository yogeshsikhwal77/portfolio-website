const github = 'https://github.com/yogeshsikhwal77/'

export const projects = [
  {
    id: 'RepoPilot',
    title: 'RepoPilot',
    description: 'A collaborative project that uses multiple AI agents to investigate and repair software issues.',
    architecture: 'A LangGraph workflow combines hybrid code retrieval, repository analysis, patch generation, and Docker-isolated testing. The project evaluates repairs on SWE-bench Lite.',
    tech: ['Python', 'LangGraph', 'Docker'],
  },
  {
    id: 'FireLM',
    title: 'FireLM',
    description: 'A decoder-only language model trained from scratch with approximately 30.6 million parameters.',
    architecture: 'A custom BPE tokenizer feeds a PyTorch Transformer through pretraining, supervised fine-tuning, and two stages of direct preference optimization. The repository compares four checkpoints and serves the final model with FastAPI.',
    tech: ['Python', 'PyTorch', 'BPE', 'FastAPI'],
  },
  {
    id: 'Fiscoryn',
    title: 'Fiscoryn',
    description: 'Financial intelligence software combining financial analysis, machine learning, and document retrieval.',
    architecture: 'The project brings together deterministic financial calculations, classification, anomaly detection, forecasting, scenario simulation, and retrieval over financial documents.',
    tech: ['Python', 'Machine learning', 'RAG'],
    status: 'In development',
  },
  {
    id: 'SpectraFi',
    title: 'SpectraFi',
    description: 'A multimodal financial PDF assistant that answers questions about text, tables, and charts.',
    architecture: 'The app combines Gemini’s multimodal capabilities with a LangChain retrieval pipeline and ChromaDB. Streamlit provides the document and question interface.',
    tech: ['Python', 'Gemini', 'LangChain', 'ChromaDB'],
  },
  {
    id: 'AutoDataCleaner',
    title: 'AutoDataCleaner',
    description: 'An automated data-cleaning pipeline that prepares datasets for machine learning.',
    architecture: 'The pipeline handles missing values, duplicates, outliers, and categorical encoding, then produces training and test datasets plus a cleaning report.',
    tech: ['Python', 'Pandas', 'NumPy'],
  },
  {
    id: 'ICS-Project',
    title: 'ICS Project',
    description: 'A console-based student academic management system with separate student and teacher roles.',
    architecture: 'Separate login, student, and teacher modules manage attendance, assignments, quizzes, and grades. The program stores records in binary files.',
    tech: ['C', 'File handling'],
  },
].map(project => ({ ...project, githubLink: github + project.id }))
