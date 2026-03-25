from typing import List
from repository.category_repo import CategoryRepository
from schema.category import CategoryResponse

class CategoryService:
    def __init__(self):
        self.repo = CategoryRepository()

    def get_all_categories(self) -> List[CategoryResponse]:
        """處理獲取分類的商業邏輯"""
        return self.repo.get_all()
