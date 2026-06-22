from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional, List
from bson import ObjectId
import os, hashlib, logging
from pathlib import Path
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

UTC = timezone.utc

mongo_url = os.environ['MONGO_URL']
client    = AsyncIOMotorClient(mongo_url)
db        = client[os.environ['DB_NAME']]

app        = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
logger = logging.getLogger(__name__)

# ── ObjectId helper ────────────────────────────────────────────────
PyObjectId = Annotated[str, BeforeValidator(str)]

# ── Admin auth helper ──────────────────────────────────────────────
def _admin_token() -> str:
    pw = os.environ.get('ADMIN_PASSWORD', 'mouzy2024')
    return hashlib.sha256(pw.encode()).hexdigest()

def _is_admin(request: Request) -> bool:
    return request.headers.get('X-Admin-Token', '') == _admin_token()

# ── Models ─────────────────────────────────────────────────────────
class MenuItemCreate(BaseModel):
    categoryId: str
    nameEn: str
    nameAr: str
    descEn: str = ''
    descAr: str = ''
    image: str  = ''
    priceSmall: float
    priceLarge: float
    badge: Optional[str] = None   # 'popular' | 'sugar-free' | 'new'
    isVisible: bool = True

class MenuItemOut(MenuItemCreate):
    id: PyObjectId = Field(alias='_id')
    createdAt: datetime
    updatedAt: datetime
    class Config:
        populate_by_name = True

class MenuItemUpdate(BaseModel):
    categoryId: Optional[str]  = None
    nameEn:     Optional[str]  = None
    nameAr:     Optional[str]  = None
    descEn:     Optional[str]  = None
    descAr:     Optional[str]  = None
    image:      Optional[str]  = None
    priceSmall: Optional[float]= None
    priceLarge: Optional[float]= None
    badge:      Optional[str]  = None
    isVisible:  Optional[bool] = None

class AdminLogin(BaseModel):
    password: str

# ── Routes ─────────────────────────────────────────────────────────
@api_router.get("/")
async def root(): return {"message": "MOUZY API running"}

@api_router.post("/admin/login")
async def admin_login(body: AdminLogin):
    pw = os.environ.get('ADMIN_PASSWORD', 'mouzy2024')
    if body.password != pw:
        raise HTTPException(401, "Wrong password")
    return {"valid": True, "token": _admin_token()}

@api_router.get("/menu-items")
async def get_menu_items():
    docs = await db.menu_items.find({"isVisible": True}).sort("categoryId", 1).to_list(500)
    result = []
    for d in docs:
        d['id'] = str(d['_id'])
        d['_id'] = d['id']
        result.append(d)
    return result

@api_router.get("/menu-items/all")
async def get_all_menu_items(request: Request):
    if not _is_admin(request):
        raise HTTPException(401, "Unauthorized")
    docs = await db.menu_items.find().sort("categoryId", 1).to_list(500)
    result = []
    for d in docs:
        d['id'] = str(d['_id'])
        d['_id'] = d['id']
        result.append(d)
    return result

@api_router.post("/menu-items", status_code=201)
async def create_menu_item(item: MenuItemCreate, request: Request):
    if not _is_admin(request):
        raise HTTPException(401, "Unauthorized")
    now  = datetime.now(UTC)
    data = item.dict()
    data.update({'createdAt': now, 'updatedAt': now})
    res  = await db.menu_items.insert_one(data)
    doc  = await db.menu_items.find_one({'_id': res.inserted_id})
    doc['_id'] = str(doc['_id'])
    return doc

@api_router.put("/menu-items/{item_id}")
async def update_menu_item(item_id: str, update: MenuItemUpdate, request: Request):
    if not _is_admin(request):
        raise HTTPException(401, "Unauthorized")
    patch = {k: v for k, v in update.dict().items() if v is not None}
    patch['updatedAt'] = datetime.now(UTC)
    await db.menu_items.update_one({'_id': ObjectId(item_id)}, {'$set': patch})
    doc = await db.menu_items.find_one({'_id': ObjectId(item_id)})
    if not doc:
        raise HTTPException(404, "Not found")
    doc['_id'] = str(doc['_id'])
    return doc

@api_router.delete("/menu-items/{item_id}", status_code=204)
async def delete_menu_item(item_id: str, request: Request):
    if not _is_admin(request):
        raise HTTPException(401, "Unauthorized")
    await db.menu_items.delete_one({'_id': ObjectId(item_id)})

# ── Include router ─────────────────────────────────────────────────
app.include_router(api_router)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"],
                   allow_headers=["*"], allow_credentials=True)

# ── Seed on startup ────────────────────────────────────────────────
@app.on_event("startup")
async def seed_database():
    count = await db.menu_items.count_documents({})
    if count > 0:
        logger.info(f"DB already has {count} menu items — skipping seed")
        return
    from seed_data import SEED_ITEMS
    now = datetime.now(UTC)
    for item in SEED_ITEMS:
        item['createdAt'] = now
        item['updatedAt'] = now
    await db.menu_items.insert_many(SEED_ITEMS)
    logger.info(f"Seeded {len(SEED_ITEMS)} menu items")

@app.on_event("shutdown")
async def shutdown(): client.close()
