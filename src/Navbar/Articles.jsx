import React from 'react';
import "./Articles.css";
import ArticlesPart1 from '../ArticlesPart1';
import ArticlesPart2 from '../ArticlesPart2';

const Articles = () => {
  return (
    <div>
      <div className='articles-1'>
        <div className="articles-1-2">
          <div className='articles-1-3'>
            <div className='articles-1-4'>
              <span>Knowledge Hub</span>
            </div>
            <div className='articles-1-5'>
              <h1>
                <span className='articlesspan'>Regulatory</span> <br />
                <span>Insights</span>
              </h1>
              <p>Stay informed with the latest regulatory updates, compliance best practices, and industry insights from our expert team.</p>
            </div>
            <div className='articles-1-6'>
              <div className='articles-1-7'>
                <button>Explore Articles</button>
              </div>
              <div className='articles-1-8'>
                <button>Subscribe to Newsletter</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ArticlesPart1 />
      <ArticlesPart2 />
    </div>
  )
}

export default Articles