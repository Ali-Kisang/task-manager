from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoUpdate


def get_todo(db: Session, todo_id: int, user_id: int) -> Optional[Todo]:
    return db.query(Todo).filter(Todo.id == todo_id, Todo.user_id == user_id).first()


def get_todos(db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Todo]:
    return db.query(Todo).filter(Todo.user_id == user_id).offset(skip).limit(limit).all()


def create_todo(db: Session, todo: TodoCreate, user_id: int) -> Todo:
    db_todo = Todo(**todo.dict(), user_id=user_id)
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


def update_todo(db: Session, todo_id: int, user_id: int, todo_update: TodoUpdate) -> Optional[Todo]:
    db_todo = get_todo(db, todo_id, user_id)
    if not db_todo:
        return None
    
    update_data = todo_update.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(db_todo, field, value)
    
    db.commit()
    db.refresh(db_todo)
    return db_todo


def delete_todo(db: Session, todo_id: int, user_id: int) -> bool:
    db_todo = get_todo(db, todo_id, user_id)
    if not db_todo:
        return False
    
    db.delete(db_todo)
    db.commit()
    return True