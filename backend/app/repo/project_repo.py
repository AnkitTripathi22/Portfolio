from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.project import Project
from app.req.project_schema import ProjectCreate, ProjectUpdate

class ProjectRepository:
    @staticmethod
    def get_all(
        db: Session,
        category: Optional[str] = None,
        is_featured: Optional[bool] = None,
        skip: int = 0,
        limit: int = 100
    ) -> List[Project]:
        query = db.query(Project)
        if category and category.lower() != "all":
            query = query.filter(Project.category.ilike(category))
        if is_featured is not None:
            query = query.filter(Project.is_featured == is_featured)
        return query.order_by(Project.created_at.desc()).offset(skip).limit(limit).all()

    @staticmethod
    def get_by_id(db: Session, project_id: int) -> Optional[Project]:
        return db.query(Project).filter(Project.id == project_id).first()

    @staticmethod
    def create(db: Session, project_in: ProjectCreate) -> Project:
        db_project = Project(
            title=project_in.title,
            description=project_in.description,
            detailed_markdown=project_in.detailed_markdown,
            image_url=project_in.image_url,
            live_link=project_in.live_link,
            github_link=project_in.github_link,
            tech_stack=project_in.tech_stack,
            category=project_in.category,
            is_featured=project_in.is_featured
        )
        db.add(db_project)
        db.commit()
        db.refresh(db_project)
        return db_project

    @staticmethod
    def update(db: Session, project_id: int, project_in: ProjectUpdate) -> Optional[Project]:
        db_project = db.query(Project).filter(Project.id == project_id).first()
        if not db_project:
            return None
        
        update_data = project_in.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_project, key, value)
            
        db.commit()
        db.refresh(db_project)
        return db_project

    @staticmethod
    def delete(db: Session, project_id: int) -> bool:
        db_project = db.query(Project).filter(Project.id == project_id).first()
        if not db_project:
            return False
        db.delete(db_project)
        db.commit()
        return True

    @staticmethod
    def count(db: Session) -> int:
        return db.query(Project).count()

project_repo = ProjectRepository()

