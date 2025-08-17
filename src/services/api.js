import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export default {
  fetchAndSave() {
    return axios.get(`${API_URL}/fetch-and-save`);
  },
  getItems() {
    return axios.get(`${API_URL}/products`);
  },
  addItem(data) {
    return axios.post(`${API_URL}/products`, data);
  },
  updateItem(id, data) {
    return axios.put(`${API_URL}/products/${id}`, data);
  },
  deleteItem(id) {
    return axios.delete(`${API_URL}/products/${id}`);
  }
};