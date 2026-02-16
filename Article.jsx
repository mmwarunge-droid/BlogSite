 import {useState} from "react";
 import {Link} from 'react-router-dom';

 const Article = ({ post }) => {
   const [Expanded, setExpanded] = useState(false);
    
   return (
    <article className="article-card">
    <div className="article-image-container">
    <img src={post.image} alt={post.title} className="article-image" />
    </div>

    <div className="article-content">
    <h2 className="article-title">{post.title}</h2>

    <p className="article-meta">

    <strong>{post.author}:</strong> | {post.date}
    </p>

    <p className={`article-description ${Expanded ? 'expanded' : ''}`}>
    {post.description}</p>

    <button
     className="read-more"
       onClick={() => setExpanded(!Expanded)}
      >
      {Expanded ? 'Show Less ↑' : 'Read More →'}
    </button>
    </div>
    </article>
    );
 }
 export default Article
