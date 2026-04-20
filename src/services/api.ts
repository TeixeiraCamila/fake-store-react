import axios from 'axios'
import type { ProductsResponse, Product, AuthResponse, Cart } from '../types'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const productsApi = {
  getAll: (limit = 30, skip = 0, select?: string) =>
    api.get<ProductsResponse>('/products', { params: { limit, skip, select } }),

  getById: (id: number) => api.get<Product>(`/products/${id}`),

  search: (q: string) =>
    api.get<ProductsResponse>('/products/search', { params: { q } }),

  getByCategory: (category: string) =>
    api.get<ProductsResponse>(`/products/category/${category}`),

  getCategories: () => api.get<string[]>('/products/category-list'),
}

export const authApi = {
  login: (username: string, password: string, expiresInMins?: number) =>
    api.post<AuthResponse>('/auth/login', {
      username,
      password,
      expiresInMins,
    }),

  refreshToken: (refreshToken: string) =>
    api.post<{ accessToken: string }>('/auth/refresh-token', {
      refreshToken,
    }),
}

export const cartsApi = {
  get: (id: number) => api.get<Cart>(`/carts/${id}`),

  add: (userId: number, products: { id: number; quantity: number }[]) =>
    api.post<Cart>('/carts/add', { userId, products }),

  update: (
    id: number,
    products: { id: number; quantity: number }[],
    merge = true
  ) => api.put<Cart>(`/carts/${id}`, { products, merge }),
}

export default api
