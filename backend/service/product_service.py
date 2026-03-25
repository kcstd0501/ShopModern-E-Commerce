from typing import List, Optional
from fastapi import HTTPException
from repository.product_repo import ProductRepository
from schema.product import ProductResponse

class ProductService:
    def __init__(self):
        self.repo = ProductRepository()

    def get_all_products(self, category: Optional[str] = None, search: Optional[str] = None) -> List[ProductResponse]:
        """處理獲取商品的商業邏輯"""
        return self.repo.get_all(category, search)

    def get_product(self, product_id: str) -> ProductResponse:
        """獲取單一商品，若無則拋出例外"""
        product = self.repo.get_by_id(product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return product
