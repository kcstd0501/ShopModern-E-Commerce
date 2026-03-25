from fastapi import APIRouter, Query
from typing import List, Optional
from schema.product import ProductResponse
from service.product_service import ProductService

router = APIRouter()
product_service = ProductService()

@router.get("/", response_model=List[ProductResponse])
def get_products(
    category: Optional[str] = Query(None, description="依分類名稱過濾"),
    search: Optional[str] = Query(None, description="搜尋商品名稱")
):
    """獲取所有商品清單，支援過濾與搜尋"""
    return product_service.get_all_products(category=category, search=search)

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: str):
    """根據 ID 獲取單一商品詳細資訊"""
    return product_service.get_product(product_id)
