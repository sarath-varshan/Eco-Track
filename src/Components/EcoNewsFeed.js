// src/components/EcoNewsFeed.js
import React, { useState, useEffect } from 'react';
import { fetchEcoNews } from '../ecoNewsService';

const EcoNewsFeed = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getNews = async () => {
      const ecoNews = await fetchEcoNews();
      setNews(ecoNews);
      setLoading(false);
    };

    getNews();
  }, []);

  if (loading) {
    return <div>Loading eco news...</div>;
  }

  return (
    <div className="eco-news-feed">
      <h2>Latest Eco News & Articles</h2>
      {news.length === 0 ? (
        <p>No articles available at the moment.</p>
      ) : (
        <ul>
          {news.map((article, index) => (
            <li key={index} className="eco-news-item">
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <small>Source: {article.source.name}</small>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EcoNewsFeed;
