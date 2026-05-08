interface BlogCardProps {
  image: string
  title: string
}

const BlogCard: React.FC<BlogCardProps> = ({ image, title }) => {
  return (
    <div className="blog-card">
      <img src={image} alt={title} />
      <h4>{title}</h4>
      <span>8 MIN READ</span>
    </div>
  )
}

export default BlogCard