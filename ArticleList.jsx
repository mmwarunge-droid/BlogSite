 import Article from './Article'

 const ArticleList = ({posts}) => {
 if (!posts || posts.length === 0) {
    return <p>No articles available.</p>;
  }
    return (
        <div className="block-grid">
            {posts.map((post) => (
                <Article key={post.id} post={post} />
            ))}
        </div>
    );
 };

 export default ArticleList;