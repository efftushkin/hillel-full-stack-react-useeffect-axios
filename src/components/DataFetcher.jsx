import { useState, useEffect } from 'react';
import axios from 'axios';
import './DataFetcher.css';

function DataFetcher({ nsfw = false }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await axios.get(
          `https://abhi-api.vercel.app/api/fun/meme?nsfw=${nsfw}`
        );
        
        setData(response.data);
      } catch (err) {
        setError(err.message || 'Сталася помилка при завантаженні даних');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [nsfw]);

  if (loading) {
    return (
      <div className="data-fetcher">
        <div className="loading">Завантаження даних...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="data-fetcher">
        <div className="error">
          <h3>Помилка!</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="data-fetcher">
        <div className="no-data">Немає даних для відображення</div>
      </div>
    );
  }

  return (
    <div className="data-fetcher">
      <div className="meme-container">
        <h2 className="meme-title">{data.result.title}</h2>
        <img 
          src={data.result.meme_url} 
          alt={data.result.title} 
          className="meme-image"
        />
      </div>
    </div>
  );
}

export default DataFetcher;
