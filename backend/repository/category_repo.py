from typing import List, Optional
from repository.supabase_client import get_supabase_client
from schema.category import CategoryResponse

class CategoryRepository:
    def __init__(self):
        self.client = get_supabase_client()

    def get_all(self) -> List[CategoryResponse]:
        """從 Supabase 獲取所有分類資料"""
        response = self.client.table("categories").select("*").execute()
        return [CategoryResponse(**item) for item in response.data]
