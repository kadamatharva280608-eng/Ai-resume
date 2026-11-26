import asyncio
import json
import uuid
from typing import Any, Dict, List, Optional
from pathlib import Path
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import MONGODB_URL, DATABASE_NAME, DATA_DIR

class AsyncMockCursor:
    def __init__(self, items: List[Dict[str, Any]]):
        self._items = items
        self._iter = iter(items)

    def sort(self, key_or_list, direction=None):
        if isinstance(key_or_list, list):
            for key, direct in reversed(key_or_list):
                reverse = direct == -1
                self._items.sort(key=lambda x: x.get(key, ""), reverse=reverse)
        elif isinstance(key_or_list, str):
            reverse = direction == -1
            self._items.sort(key=lambda x: x.get(key_or_list, ""), reverse=reverse)
        return self

    def limit(self, n: int):
        self._items = self._items[:n]
        return self

    def skip(self, n: int):
        self._items = self._items[n:]
        return self

    async def to_list(self, length: Optional[int] = None) -> List[Dict[str, Any]]:
        if length is not None:
            return self._items[:length]
        return self._items

    def __aiter__(self):
        return self

    async def __anext__(self):
        try:
            return next(self._iter)
        except StopIteration:
            raise StopAsyncIteration

class FileDocumentCollection:
    def __init__(self, name: str, filepath: Path):
        self.name = name
        self.filepath = filepath
        self._lock = asyncio.Lock()
        self._data: List[Dict[str, Any]] = []
        self._load()

    def _load(self):
        if self.filepath.exists():
            try:
                with open(self.filepath, "r", encoding="utf-8") as f:
                    self._data = json.load(f)
            except Exception:
                self._data = []
        else:
            self._data = []

    def _save(self):
        with open(self.filepath, "w", encoding="utf-8") as f:
            json.dump(self._data, f, indent=2, default=str)

    def _match(self, doc: Dict[str, Any], query: Dict[str, Any]) -> bool:
        for k, v in query.items():
            if k == "$or" and isinstance(v, list):
                if not any(self._match(doc, subq) for subq in v):
                    return False
                continue
            if k not in doc:
                return False
            if isinstance(v, dict):
                # Simple nested checks or operators
                if "$in" in v and doc[k] not in v["$in"]:
                    return False
                if "$ne" in v and doc[k] == v["$ne"]:
                    return False
            elif doc[k] != v:
                return False
        return True

    async def insert_one(self, doc: Dict[str, Any]):
        async with self._lock:
            doc_copy = dict(doc)
            if "_id" not in doc_copy:
                doc_copy["_id"] = str(uuid.uuid4())
            self._data.append(doc_copy)
            self._save()
            class InsertResult:
                def __init__(self, inserted_id):
                    self.inserted_id = inserted_id
            return InsertResult(doc_copy["_id"])

    async def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        async with self._lock:
            for doc in self._data:
                if self._match(doc, query):
                    return dict(doc)
            return None

    def find(self, query: Optional[Dict[str, Any]] = None) -> AsyncMockCursor:
        query = query or {}
        matched = [dict(d) for d in self._data if self._match(d, query)]
        return AsyncMockCursor(matched)

    async def update_one(self, query: Dict[str, Any], update: Dict[str, Any]):
        async with self._lock:
            for i, doc in enumerate(self._data):
                if self._match(doc, query):
                    updated = dict(doc)
                    if "$set" in update:
                        updated.update(update["$set"])
                    self._data[i] = updated
                    self._save()
                    class UpdateResult:
                        modified_count = 1
                    return UpdateResult()
            class UpdateResult:
                modified_count = 0
            return UpdateResult()

    async def delete_one(self, query: Dict[str, Any]):
        async with self._lock:
            for i, doc in enumerate(self._data):
                if self._match(doc, query):
                    del self._data[i]
                    self._save()
                    class DeleteResult:
                        deleted_count = 1
                    return DeleteResult()
            class DeleteResult:
                deleted_count = 0
            return DeleteResult()

    async def count_documents(self, query: Optional[Dict[str, Any]] = None) -> int:
        async with self._lock:
            if not query:
                return len(self._data)
            return sum(1 for d in self._data if self._match(d, query))

class DatabaseManager:
    def __init__(self):
        self.is_connected = False
        self.is_fallback = False
        self.client: Optional[AsyncIOMotorClient] = None
        self.db: Any = None
        self.collections: Dict[str, Any] = {}

    async def connect(self):
        try:
            # Test Mongo connection with 1-second timeout
            client = AsyncIOMotorClient(MONGODB_URL, serverSelectionTimeoutMS=1000)
            await client.admin.command('ping')
            self.client = client
            self.db = client[DATABASE_NAME]
            self.is_connected = True
            self.is_fallback = False
            print(f"[Database] Connected successfully to MongoDB at {MONGODB_URL}")
        except Exception as e:
            self.is_fallback = True
            self.is_connected = True
            print(f"[Database] MongoDB unavailable ({e}). Using embedded JSON document storage at {DATA_DIR}.")

    def get_collection(self, name: str):
        if not self.is_fallback and self.db is not None:
            return self.db[name]
        if name not in self.collections:
            path = DATA_DIR / f"{name}.json"
            self.collections[name] = FileDocumentCollection(name, path)
        return self.collections[name]

    async def close(self):
        if self.client:
            self.client.close()

db_manager = DatabaseManager()

def get_collection(name: str):
    return db_manager.get_collection(name)
