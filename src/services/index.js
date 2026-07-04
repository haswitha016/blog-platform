import api from './api.js';

// Auth Services
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (credentials) => {
  const response = await api.post('/auth/register', credentials);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};

// Post Services
export const fetchPosts = async () => {
  const response = await api.get('/posts');
  return response.data;
};

export const fetchPost = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};

export const createPost = async (data) => {
  const response = await api.post('/posts', data);
  return response.data;
};

export const updatePost = async (id, data) => {
  const response = await api.put(`/posts/${id}`, data);
  return response.data;
};

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);
  return response.data;
};

// Comment Services
export const fetchComments = async (postId) => {
  const response = await api.get(`/comments/${postId}`);
  return response.data;
};

export const createComment = async (postId, data) => {
  const response = await api.post(`/comments/${postId}`, data);
  return response.data;
};

export const deleteComment = async (commentId) => {
  const response = await api.delete(`/comments/${commentId}`);
  return response.data;
};
