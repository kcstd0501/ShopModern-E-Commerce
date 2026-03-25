from pydantic import BaseModel
from typing import List, Optional

class CategoryBase(BaseModel):
    id: str
    name: str
    icon: str
    image: str

class CategoryResponse(CategoryBase):
    pass
