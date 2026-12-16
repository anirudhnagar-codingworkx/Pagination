export interface Product {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    rating: string,
    thumbnail: string
}

export interface ProductRespone {
    products: Product[],
    total: number
}
