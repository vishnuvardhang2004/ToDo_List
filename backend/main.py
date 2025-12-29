from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from pymongo import MongoClient
from bson import ObjectId

app = FastAPI()

# Allow all origins for simplicity
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
client = MongoClient("mongodb://localhost:27017")
db = client["todolist_db"]
todos_collection = db["todos"]


class TodoIn(BaseModel):
    text: str


class Todo(BaseModel):
    id: str
    text: str
    done: bool


def todo_helper(todo) -> Todo:
    return Todo(
        id=str(todo["_id"]),
        text=todo["text"],
        done=todo["done"],
    )


@app.get("/todos", response_model=List[Todo])
def get_todos():
    todos = [todo_helper(t) for t in todos_collection.find()]
    return todos


@app.post("/todos", response_model=Todo)
def create_todo(todo_in: TodoIn):
    new_todo = {"text": todo_in.text, "done": False}
    result = todos_collection.insert_one(new_todo)
    new_todo["_id"] = result.inserted_id
    return todo_helper(new_todo)


@app.put("/todos/{todo_id}", response_model=Todo)
def toggle_todo(todo_id: str):
    try:
        oid = ObjectId(todo_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID")

    existing = todos_collection.find_one({"_id": oid})
    if not existing:
        raise HTTPException(status_code=404, detail="Todo not found")

    todos_collection.update_one(
        {"_id": oid},
        {"$set": {"done": not existing["done"]}},
    )
    updated = todos_collection.find_one({"_id": oid})
    return todo_helper(updated)


@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: str):
    try:
        oid = ObjectId(todo_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID")

    result = todos_collection.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Todo not found")

    return {"message": "deleted"}





































































