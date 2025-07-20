// src/ecoNewsService.js
import axios from 'axios';

const API_KEY = '3c6b5ded96f14d19a962efc276a899e9';
const BASE_URL = `https://newsapi.org/v2/everything?q=sustainability&apiKey=${API_KEY}`;

export const fetchEcoNews = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching eco news:', error);
    return [];
  }
};
