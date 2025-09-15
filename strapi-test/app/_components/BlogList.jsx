import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import Link from 'next/link';
import { convertToMarkdown } from '@/lib/ConvertToMarkdown';

export default function BlogList({ blogs,footer }) {
  if (!blogs || blogs.length === 0) {
    return <div>কোনো ব্লগ পোস্ট পাওয়া যায়নি</div>;
  }

  return (
    <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
      {blogs && blogs.map((blog) => {
        const title = blog.title;
        const date = blog.date;
        const imageUrl = blog.image?.url;
        const slug = blog.slug;
        const author = blog.authors?.[0]?.name || 'sam';
        const fullImageUrl = imageUrl 
          ? `http://localhost:1337${imageUrl}`
          : '/placeholder-image.jpg';
        const markdownContent = convertToMarkdown(blog.description);

        return (
          <div key={blog.id} className="blog-card">
            <p className='blog-title'>{title}</p>
            
            <img
              src={fullImageUrl}
              alt={fullImageUrl ?? title}
              className="blog-image"
              width="100px"
              height="100px"
            />
            
            {/* এখানে p ট্যাগের পরিবর্তে div ব্যবহার করুন */}
            <div className="blog-description">
              <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                {markdownContent}
              </ReactMarkdown>
            </div>
            
            <p className='blog-author'>{author}</p>
            <p className="blog-date">{date ? new Date(date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
                }) : "No date"}</p>
            <h2 className="blog-title">{title}</h2>
            
            <Link href={`/${slug}`} className="read-more">
              আরও পড়ুন
            </Link>
          </div>
        );
      })}
    </div>
  );
}