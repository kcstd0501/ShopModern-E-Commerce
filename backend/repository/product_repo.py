from typing import List, Optional
from repository.supabase_client import get_supabase_client
from schema.product import ProductResponse

class ProductRepository:
    def __init__(self):
        self.client = get_supabase_client()

    def get_all(self, category: Optional[str] = None, search: Optional[str] = None) -> List[ProductResponse]:
        """從 Supabase 獲取商品，支援過濾"""
        query = self.client.table("products").select("*")
        if category:
            query = query.eq("category", category)
        if search:
            query = query.ilike("name", f"%{search}%")
            
        response = query.execute()
        return [ProductResponse(**item) for item in response.data]

    def get_by_id(self, product_id: str) -> Optional[ProductResponse]:
        """從 Supabase 獲取單項商品"""
        response = self.client.table("products").select("*").eq("id", product_id).execute()
        if response.data:
            return ProductResponse(**response.data[0])
        return None
