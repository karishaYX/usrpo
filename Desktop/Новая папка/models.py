from pydantic import BaseModel
from typing import List, Optional

class Manufacturer(BaseModel):
    name: str
    country: str

class ProductCreate(BaseModel):
    name: str
    price: float
    discount: bool = False
    count_product: Optional[int] = None
    tags: List[str] = []
    manufacturer: Manufacturer

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    discount: Optional[bool] = None
    count_product: Optional[int] = None
    tags: Optional[List[str]] = None
    manufacturer: Optional[Manufacturer] = None