from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.endpoints import categories, products

app = FastAPI(title="ShopModern E-Commerce API", version="1.0.0")

# 設定 CORS 以允許前端存取
origins = [
    "http://localhost:3000",
    "http://localhost:5173", # Vite 常見 Port
    "http://127.0.0.1:5173",
    "http://0.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # 為了開發方便，暫時允許所有來源 (上線需改為特定 domains)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 註冊 Routers
app.include_router(categories.router, prefix="/api/categories", tags=["Categories"])
app.include_router(products.router, prefix="/api/products", tags=["Products"])

@app.get("/api/health")
def health_check():
    """系統健康檢查"""
    return {"status": "ok", "message": "Backend API is running properly."}
