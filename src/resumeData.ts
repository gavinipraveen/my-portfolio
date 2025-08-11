// resumeData.ts (or resumeData.js)

export const projects = [
  {
    id: "amgen",
    title: "Real-Time Patient Vitals Pipeline",
    org: "Amgen, Inc.",
    impact:
      "Kafka + Spark Streaming with sub-second alerts; S3/Redshift lakehouse; +45% query perf; HIPAA compliant with KMS/TLS/IAM.",
    stack: ["Kafka", "Spark Streaming", "EMR", "S3", "Redshift", "Glue", "KMS"],
  },
  {
    id: "huntington",
    title: "Credit Card Fraud Detection",
    org: "Huntington National Bank",
    impact:
      "Event ingestion + scoring with Kafka/Spark/MLlib; Redshift Spectrum; 25% ↑ true-positives; PCI-DSS compliant.",
    stack: ["Kafka", "Spark", "MLlib", "Airflow", "Redshift Spectrum", "Terraform"],
  },
  {
    id: "siitm",
    title: "University Data Warehouse",
    org: "Sun International Institute",
    impact:
      "Redshift DW + EMR ETL (SCD-2), Athena self-serve; centralized analytics across admissions, finance, research.",
    stack: ["EMR", "Redshift", "S3", "Glue", "Athena", "PySpark"],
  },
];

export const stack = [
  "Kafka","Spark (PySpark/Streaming)","Airflow","EMR","S3","Redshift",
  "Glue","Athena","Terraform","CloudFormation","Docker","Jenkins",
  "Git/GitHub","Python","SQL","Scala","Snowflake","Tableau","Power BI",
  "KMS","IAM","PCI-DSS","HIPAA"
];

export const kpis = [
  { label: "Active Service", value: "8+ yrs" },
  { label: "Query Performance Gain", value: "+45%", hint: "Redshift + model tuning" },
  { label: "Infra Cost Reduction", value: "20%", hint: "EMR spot + right-sizing" },
  { label: "Fraud Catch Lift", value: "25%", hint: "Spark MLlib scoring" },
];

export const experience = [
  {
    org: "Amgen, Inc.",
    role: "Senior Software Engineer",
    dates: "Sep 2024 – Present",
    bullets: [
      "Built Kafka + Spark Streaming pipeline for vitals; sub-second alerting; HIPAA compliant.",
      "AWS S3 + Redshift analytics platform; ~45% clinical query performance improvement.",
      "Automated ETL on EMR; Glue Data Catalog for metadata + governance.",
      "Cost optimization ~20% via EMR spot + tuning; CloudWatch/Lambda for proactive alerts."
    ],
    stack: ["Kafka","Spark","EMR","S3","Redshift","Glue","KMS","Tableau","Power BI"]
  },
  {
    org: "Huntington National Bank",
    role: "Senior Software Engineer",
    dates: "Nov 2023 – Aug 2024",
    bullets: [
      "Real-time fraud detection on Kafka/Spark; PCI-DSS compliant.",
      "Redshift Spectrum for S3 + DW joins; ~30% storage savings.",
      "Airflow DAGs; Terraform + CloudFormation for IaC; CI/CD with Jenkins/Git.",
      "25% ↑ true positives; 30% faster incident response with CloudWatch."
    ],
    stack: ["Kafka","Spark MLlib","Airflow","Redshift Spectrum","Terraform","Jenkins","Git"]
  },
  {
    org: "Sun International Institute of Tourism & Management",
    role: "Senior Software Engineer",
    dates: "Jun 2020 – Jul 2023",
    bullets: [
      "Redshift DW centralization; EMR batch ETL with SCD-2.",
      "Athena self-service; Kafka for real-time app events."
    ],
    stack: ["EMR","Redshift","S3","Glue","Athena","Kafka","PySpark"]
  },
  {
    org: "Right Recruit HR Services",
    role: "Junior Software Engineer",
    dates: "Mar 2018 – May 2020",
    bullets: [
      "Python ETL to MySQL; PII anonymization + access controls.",
      "Power BI dashboards for hiring pipeline + attrition."
    ],
    stack: ["Python","Airflow","MySQL","Power BI"]
  },
  {
    org: "Senora Beach Resorts",
    role: "Junior Software Engineer",
    dates: "Mar 2017 – Feb 2018",
    bullets: [
      "Data migration scripts (Python/SQL) for ERP; performance tuning.",
      "S3 archival for 5+ years of historical records."
    ],
    stack: ["Python","MySQL","Excel","AWS S3"]
  },
];

export const certifications = [
  {
    id: "aws-mls-c01",
    name: "AWS Certified Machine Learning – Specialty (MLS-C01)",
    org: "Amazon Web Services"
  },
];