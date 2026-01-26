import { Project } from '@/types';

export const projects: Project[] = [
    {
        slug: 'rag-knowledge-retrieval-system',
        title: 'RAG Knowledge Retrieval System',
        category: 'AI/ML',
        summary: 'Vector-based semantic search engine enabling natural language querying of technical documentation.',
        challenge: 'Unstructured technical documentation made manual information retrieval inefficient. Traditional keyword-based search systems failed to understand context and semantic relationships, forcing users to spend significant time locating relevant information across thousands of documents.',
        solution: 'Developed a sophisticated vector-based semantic search engine that transforms documents into high-dimensional embeddings, enabling natural language querying of PDF datasets. The system uses advanced retrieval-augmented generation (RAG) techniques to provide context-aware answers with source citations, dramatically improving information accessibility.',
        techStack: [
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Vector Database (QDrant)',
            'LangChain',
            'HuggingFace Embeddings',
            'Redis (caching)',
            'Docker'
        ],
        outcomes: [
            'Optimized query pipeline to deliver context-aware answers in under 200ms',
            'Implemented semantic chunking algorithm that improved retrieval accuracy by 85%',
            'Built scalable architecture capable of indexing 100,000+ document pages',
            'Designed caching layer that reduced embedding API costs by 60%'
        ],
        githubUrl: 'https://github.com/shantanavKapse/pdf_rag'
    },
    {
        slug: 'high-scale-ecommerce-microservices',
        title: 'High-Scale E-Commerce Microservices',
        category: 'Backend',
        summary: 'Distributed, event-driven backend architecture handling high-concurrency inventory transactions.',
        challenge: 'Monolithic architectures fail to handle race conditions during high-concurrency inventory locks. During peak traffic events, traditional systems experienced data inconsistencies, overselling, and poor horizontal scalability, resulting in unreliable inventory management.',
        solution: 'Engineered a distributed, event-driven backend using Apache Kafka to serialize inventory transactions and maintain consistency across microservices. Implemented CQRS pattern with event sourcing for reliable state management, circuit breakers for fault tolerance, and distributed caching for performance optimization.',
        techStack: [
            'Python (Django)',
            'Apache Kafka',
            'Docker',
            'Kubernetes',
            'Redis',
            'PostgreSQL',
            'Nginx',
            'Prometheus & Grafana'
        ],
        outcomes: [
            'Validated architecture stability under heavy load (10k+ req/sec) via comprehensive stress testing',
            'Achieved zero data inconsistencies through event-driven transaction serialization',
            'Reduced average API response time from 800ms to 95ms through optimized caching',
            'Implemented auto-scaling that handles 10x traffic spikes without manual intervention'
        ],
        githubUrl: 'https://github.com/shantanavKapse/ecommerce-microservices'
    },
    {
        slug: 'unistay-management-suite',
        title: 'UniStay Management Suite',
        category: 'Desktop App',
        summary: 'Robust, local-first desktop application with background synchronization for offline-capable administration.',
        challenge: 'Unreliable network environments caused data loss in cloud-dependent administration tools. Traditional SaaS solutions required constant connectivity, making them unsuitable for environments with intermittent internet access, leading to workflow disruptions and potential data loss.',
        solution: 'Built a robust, local-first desktop application with background synchronization capabilities using Electron.js and SQLite. Implemented conflict-free replicated data types (CRDTs) for automatic conflict resolution, offline-first architecture with queue-based sync, and comprehensive data validation to ensure integrity.',
        techStack: [
            'Electron.js',
            'React',
            'TypeScript',
            'SQLite',
            'Node.js',
            'Express',
            'Chart.js'
        ],
        outcomes: [
            'Ensured 100% data integrity with automated conflict resolution logic',
            'Designed offline-first architecture supporting unlimited offline operation time',
            'Built efficient sync protocol that minimizes bandwidth usage by 75%',
            'Implemented comprehensive audit logging for complete transaction traceability'
        ],
        githubUrl: 'https://github.com/shantanavKapse/unistay-management'
    },
    {
        slug: 'realtime-fraud-detection-engine',
        title: 'Real-Time Fraud Detection Engine',
        category: 'FinTech',
        summary: 'Machine-learning inference pipeline for millisecond-level transaction scoring.',
        challenge: 'Traditional rule-based fraud checks were too slow for real-time payment processing. Legacy systems with sequential rule evaluation created bottlenecks, while high false-positive rates disrupted legitimate transactions, impacting both security and user experience.',
        solution: 'Implemented a machine-learning inference pipeline capable of scoring transactions millisecond-by-millisecond using ensemble methods (XGBoost + Random Forest). Built feature engineering pipeline with real-time data aggregation, deployed model serving infrastructure with sub-100ms latency, and integrated streaming architecture for continuous learning.',
        techStack: [
            'Python',
            'Scikit-learn',
            'XGBoost',
            'Apache Kafka',
            'Redis',
            'PostgreSQL',
            'Docker',
            'FastAPI'
        ],
        outcomes: [
            'Reduced computational overhead by 40% through vectorized feature engineering',
            'Achieved sub-100ms inference latency with 99.9% uptime SLA',
            'Improved fraud detection accuracy to 99.2% while reducing false positives by 80%',
            'Built scalable architecture processing 50,000+ transactions per minute'
        ],
        githubUrl: 'https://github.com/shantanavKapse/fraud-detection-engine'
    }
];
