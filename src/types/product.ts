
export interface Category{
    id: number
    name: string
}

export interface Product {
    id: number;
    name: string;
    category: string | Category;
    price: number;
    stock: number;
    isActive: boolean;
}

export function getCategoryName(category:Product['category']):string {
    if (!category) return 'ไม่ระบุหมวดหมู่'
    return typeof category === 'string' ? category : category.name
}