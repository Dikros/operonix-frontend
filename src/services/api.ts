import axios from 'axios';
import { Product, BlogPost, ContactMessage } from '../types';

const API_ROOT = '/api';

export const serviceApi = {
  // Get Catalog Products / IT Services with full backend filter support
  async getProducts(params?: {
    category?: string;
    search?: string;
    priceMin?: number;
    priceMax?: number;
    tag?: string;
  }): Promise<Product[]> {
    const response = await axios.get(`${API_ROOT}/products/`, { params }); // Added trailing slash
    return response.data;
  },

  // Get specific Product Details
  async getProductById(id: string): Promise<Product> {
    const response = await axios.get(`${API_ROOT}/products/${id}/`); // Added trailing slash
    return response.data;
  },

  // Get Blog Posts with search and category tags filter
  async getBlogPosts(params?: {
    category?: string;
    search?: string;
    tag?: string;
  }): Promise<BlogPost[]> {
    const response = await axios.get(`${API_ROOT}/blog/`, { params }); // Added trailing slash
    return response.data;
  },

  // Get specific Blog Post
  async getBlogPostBySlug(id: string): Promise<BlogPost> {
    const response = await axios.get(`${API_ROOT}/blog/${id}/`); // Added trailing slash
    return response.data;
  },

  // Send feedback and custom project inquiry formulas
  async submitContact(data: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): Promise<{ success: boolean; data?: ContactMessage }> {
    const response = await axios.post(`${API_ROOT}/contacts/`, data); // Added trailing slash
    return response.data;
  }
};