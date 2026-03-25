import { useState, useEffect } from 'react';
import { Product, Category } from './types';

const API_BASE = 'http://localhost:8000/api';

let cachedProducts: Product[] | null = null;
let cachedCategories: Category[] | null = null;
let promises: { products?: Promise<Product[]>, categories?: Promise<Category[]> } = {};

export function useStoreData() {
  const [products, setProducts] = useState<Product[]>(cachedProducts || []);
  const [categories, setCategories] = useState<Category[]>(cachedCategories || []);
  const [loading, setLoading] = useState(!cachedProducts || !cachedCategories);

  useEffect(() => {
    if (cachedProducts && cachedCategories) {
      setProducts(cachedProducts);
      setCategories(cachedCategories);
      setLoading(false);
      return;
    }
    
    if (!promises.products) {
      promises.products = fetch(`${API_BASE}/products`).then(r => r.json());
    }
    if (!promises.categories) {
      promises.categories = fetch(`${API_BASE}/categories`).then(r => r.json());
    }

    Promise.all([promises.products, promises.categories]).then(([p, c]) => {
      cachedProducts = p;
      cachedCategories = c;
      setProducts(p);
      setCategories(c);
      setLoading(false);
    }).catch(err => {
      console.error("API Fetch Error:", err);
      setLoading(false);
    });
  }, []);

  return { products, categories, loading };
}
