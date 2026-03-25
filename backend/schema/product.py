from pydantic import BaseModel
from typing import List, Optional

class ProductBase(BaseModel):
    id: str
    name: str
    description: str
    price: float
    originalPrice: Optional[float] = None
    image: str
    rating: float
    reviews: int
    category: str
    isNew: Optional[bool] = False
    colors: Optional[List[str]] = None
    sizes: Optional[List[str]] = None

class ProductResponse(ProductBase):
    pass
