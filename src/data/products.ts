import type { Product } from "../types/product";


export const products: Product[] = [
    {
        id: 1,
        name: "Keyboard",
        category: "Peripheral",
        price: 1500,
        stock: 10,
        isActive: true
    },
    {
        id: 2,
        name: "Mouse",
        category: "Peripheral",
        price: 500,
        stock: 20,
        isActive: true
    },
    {
        id: 3,
        name: "Monitor",
        category: "Peripheral",
        price: 4000,
        stock: 0,
        isActive: false
    },
    {
        id: 4,
        name: "CPU",
        category: "Component",
        price: 10000,
        stock: 2,
        isActive: true
    },
    {
        id: 5,
        name: "RAM",
        category: "Component",
        price: 3000,
        stock: 15,
        isActive: false
    },
    {
        id: 6,
        name: "Graphics Card",
        category: "Component",
        price: 20000,
        stock: 1,
        isActive: true
    },
    {
        id: 7,
        name: "SSD",
        category: "Storage",
        price: 4000,
        stock: 8,
        isActive: true
    },
    {
        id: 8,
        name: "HDD",
        category: "Storage",
        price: 2000,
        stock: 12,
        isActive: true
    }
]