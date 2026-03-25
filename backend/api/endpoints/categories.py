from fastapi import APIRouter
from typing import List
from schema.category import CategoryResponse
from service.category_service import CategoryService

router = APIRouter()
category_service = CategoryService()

@router.get("/", response_model=List[CategoryResponse])
def get_categories():
    """獲取所有分類清單"""
    return category_service.get_all_categories()
