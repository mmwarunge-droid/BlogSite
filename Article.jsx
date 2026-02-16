 import {Link} from 'react-router-dom'

 const Article = ({ post }) => {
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

    <p className="article-description">
    {post.description}</p>

    <Link to="/about" className="read-more">
    Read More →
    </Link>
    </div>
    </article>
    );
 }
 export default Article
