import logging
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, Base, engine
from app.core.config import settings
from app.repo.user_repo import user_repo
from app.repo.project_repo import project_repo
from app.repo.analytics_repo import analytics_repo
from app.req.project_schema import ProjectCreate

logger = logging.getLogger(__name__)

INITIAL_PROJECTS = [
    {
        "title": "CloudScale Distributed Observability Platform",
        "description": "High-throughput telemetry ingestion & log aggregation engine built with FastAPI, and ClickHouse for microservice clusters.",
        "detailed_markdown": """### Architecture & Technical Highlights
- **Ingestion Pipeline**: Asynchronous event streams processing over 100k events/sec.
- **Query Engine**: Sub-second analytical queries on terabyte datasets using ClickHouse columnar storage.
- **Alerting & Webhooks**: Dynamic alert rules engine with automated Slack & PagerDuty notifications.
- **Tech Stack**: Python 3.11, FastAPI, Docker, Kubernetes, ClickHouse, Prometheus, Grafana.""",
        "image_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        "live_link": "https://cloudscale-demo.io",
        "github_link": "https://github.com/developer/cloudscale-observability",
        "tech_stack": ["FastAPI", "Python", "Docker", "Kubernetes", "PostgreSQL"],
        "category": "Backend",
        "is_featured": True
    },
    {
        "title": "Nexus AI Developer Copilot & Codebase QA",
        "description": "Context-aware LLM developer assistant using RAG embeddings to index multi-repo codebases and automate PR review summaries.",
        "detailed_markdown": """### System Overview
- **Vector Embeddings**: AST-chunked syntax trees embedded via text-embedding-004 and stored in pgvector.
- **Hybrid Search**: Dense semantic search combined with sparse BM25 keyword matching for pinpoint code retrieval.
- **Automated Workflows**: GitHub Action triggers automated PR diff review with suggested fixes.""",
        "image_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        "live_link": "https://nexus-ai-dev.vercel.app",
        "github_link": "https://github.com/developer/nexus-ai-copilot",
        "tech_stack": ["Next.js", "FastAPI", "Gemini API", "TypeScript", "TailwindCSS","BootstrapCSS"],
        "category": "Full-Stack",
        "is_featured": True
    },
    {
        "title": "FinPulse Real-Time Financial Trading Terminal",
        "description": "Ultra-low-latency financial dashboard delivering live crypto & equity ticker feeds via WebSockets with interactive TradingView charts.",
        "detailed_markdown": """### Performance & Optimization
- **Binary Streaming**: Zero-copy WebSocket packet parsing for 60fps tick charts.
- **State Management**: Scalable reactive state layer ensuring smooth rendering during market volatility.
- **Security**: JWT & API key HMAC signature verification on financial endpoints.""",
        "image_url": "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80",
        "live_link": "https://finpulse-trade.io",
        "github_link": "https://github.com/developer/finpulse-terminal",
        "tech_stack": ["React", "Next.js", "WebSockets", "Node.js", "Redis", "Bootstrap 5"],
        "category": "Frontend",
        "is_featured": True
    },
    {
        "title": "KubeGuard GitOps Security Compliance Scanner",
        "description": "Automated Kubernetes manifest security auditor detecting misconfigured RBAC, excessive privileges, and exposed container secrets.",
        "detailed_markdown": """### Capabilities
- **Static Analysis**: Parses Helm charts, Kustomize overlays, and plain YAML manifests.
- **CIS Benchmark**: 100+ automated compliance rules mapped directly to NIST & CIS Kubernetes standards.
- **CI/CD Integration**: Emits SARIF reports into GitHub Advanced Security.""",
        "image_url": "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=80",
        "live_link": "https://kubeguard-security.io",
        "github_link": "https://github.com/developer/kubeguard-gitops",
        "tech_stack": ["Python", "Kubernetes", "Docker", "Alembic"],
        "category": "DevOps & Cloud",
        "is_featured": False
    }
]

def seed_database(db: Session) -> None:
    # 1. Create default admin if not present and ADMIN_PASSWORD is configured
    admin_user = user_repo.get_by_username(db, settings.ADMIN_USERNAME)
    if not admin_user:
        if settings.ADMIN_PASSWORD:
            logger.info("Creating default admin account (%s)...", settings.ADMIN_USERNAME)
            user_repo.create(
                db=db,
                username=settings.ADMIN_USERNAME,
                email=settings.ADMIN_EMAIL,
                password=settings.ADMIN_PASSWORD,
                is_superuser=True
            )
            logger.info("Default admin created successfully.")
        else:
            logger.warning("ADMIN_PASSWORD is empty; skipping initial admin account creation.")
    else:
        if settings.ADMIN_PASSWORD and user_repo.sync_admin_credentials(
            db=db,
            user=admin_user,
            email=settings.ADMIN_EMAIL,
            password=settings.ADMIN_PASSWORD,
        ):
            logger.info("Admin credentials synchronized from environment configuration.")
        else:
            logger.info("Admin account already exists.")

    # 2. Seed projects if table is empty
    if project_repo.count(db) == 0:
        logger.info("Seeding initial portfolio projects...")
        for p in INITIAL_PROJECTS:
            project_repo.create(db, ProjectCreate(**p))
        logger.info("Seeded %d portfolio projects.", len(INITIAL_PROJECTS))

    # 3. Seed analytics baseline
    analytics_repo.track_view(db, page_name="home")
    logger.info("Database initialization and seeding completed.")

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as session:
        seed_database(session)

