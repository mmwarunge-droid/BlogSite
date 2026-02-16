 import {Link} from 'react-router-dom'

 const BlogCard = ({ post }) => {
    return (
    <article className="blog-card">
    <div className="blog-image-wrapper">
    <img src={post.image} alt={post.title} className="blog-image" />
    </div>

    <div className="blog-content">
    <h2 className="blog-title">{post.title}</h2>

    <p className="blog-meta">
    <span className="blog-author">{post.author}</span>
    <span className="meta-separator">|</span>
    <span>{post.date}</span>
    </p>

    <p className="blog-description">
    {post.description}</p>

     <Link to="/about" className="read-more">
    Read More →
    </Link>
    </div>
    </article>
    );
 }
 export default BlogCard
