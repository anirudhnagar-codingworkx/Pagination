import axios from 'axios';
import { type Product, type ProductRespone } from '../types/types';
const API = 'https://dummyjson.com/products';

export const getProducts = async (page: number, category = 'all',signal: AbortSignal): Promise<[Product[], number]> => {
  try {
    const url = category === 'all'? API : `${API}/category/${encodeURIComponent(category)}`
    const res = await axios.get<ProductRespone>(url,{
      params: {
        limit: 10,
        skip: page*10,
        select: "id,title,price,category,thumbnail,rating,description"
      }
    });
    return [res.data.products, res.data.total];
  } catch (err) {
      throw new Error("Failed to fetch products")
    }
};

export const getCategoryList = async (): Promise<string[]> => {
  try{
    const res = await axios.get<string[]>(`${API}/category-list`);
    return res.data
  }catch(err){
    throw new Error("Failed to get categories"); 
  }
};

export const getSearchedProducts = async (search: string, page: number = 0,signal: AbortSignal): Promise<[Product[], number]> => {
  try{const res = await axios.get<ProductRespone>(`${API}/search`,{
    params : {
      q: search,
      limit: 10,
      skip: page * 10,
      select: "id,title,price,category,thumbnail,rating,description"
    },
    signal: signal
  })
  return [res.data.products,res.data.total]
}catch(err){
  throw new Error(err instanceof Error?err.message: "Failed to fetch searched products")
}
}
