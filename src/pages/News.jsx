import axios from 'axios';
import React, { useEffect, useState } from 'react';

function News() {
  const [searchQuery, setSeacrhQuery] = useState("world");
  const [loadNews, setLoadNews] = useState(false);
  const [Newsarr, setnewsarr] = useState([]);
  const apiKey = "ec8cf45f8aa043c58d73e367f771fa0e";
  const url = `https://newsapi.org/v2/everything?q=${searchQuery}&from=2025-07-28&to=2025-07-28&sortBy=popularity&apiKey=${apiKey}`;

  const fetch = async () => {
    try {
      const res = await axios.get(url);
      if (res.status === 200) {
        console.log(res.data);
        setnewsarr(res.data.articles);
      }
    } catch (error) {
      console.log("Error fetching news:", error);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSeacrhQuery(value);
  };

  useEffect(() => {
    fetch();
  }, [loadNews]);

  return (
    <div className="news_container">
      <h2>Latest News around the World</h2>
      <div>
        <input placeholder="search" onChange={handleChange} />
        <button onClick={() => setLoadNews(!loadNews)}>Search</button>
      </div>
      <div className="news">
        {Newsarr.map((news, index) => (
          <div className="news_card" key={news.url || index}>
            <h1>{news.title}</h1>
            <div className="heading">
              <span>Published at: {news.publishedAt}</span>
              <span>Author: {news.author}</span>
            </div>
            <img src={news.urlToImage} alt={news.author} />
            <p>
              {news.description}{" "}
              <a href={news.url} target="_blank" rel="noopener noreferrer">
                more
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;
