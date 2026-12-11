from fastapi import FastAPI, HTTPException
from pathlib import Path
import json

app = FastAPI(title="API Зоомагазина")

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "Фурсова.json" 

def load_products():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


@app.get("/")
def read_root():
    return {"message": "Сервер Зоомагазина успешно работает!"}

@app.get("/products")
def get_all_products():
    products = load_products()
    return products

@app.get("/products/search")
def search_products(name: str = None, max_price: int = None):
    products = load_products()
    result = products
    
    if name:
        result = [p for p in result if name.lower() in p.get("name", "").lower()]
    
    if max_price:
        result = [p for p in result if p.get("price", 0) <= max_price]
        
    return result

@app.get("/products/{product_id}")
def get_product_by_id(product_id: int):
    products = load_products()
    for product in products:
        if product.get("id") == product_id:
            return product

    raise HTTPException(status_code=404, detail="Товар с таким ID не найден")