import { convertToMarkdown } from '@/lib/ConvertToMarkdown';
import { getBlogBySlug } from '@/lib/strapi';
import Image from 'next/image';
import React from 'react'
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

const page = async({ params }) => {
    const { slug } = params;
    const blog = await getBlogBySlug(slug);
    console.log('blog: ', blog,slug);
    const markdownContent = convertToMarkdown(blog.description);
  const fullImageUrl = blog.image?.url
    ? `http://localhost:1337${blog.image.url}`
    : "/placeholder-image.jpg";
    if (!blog) {
    return <div>❌ Blog Not Found</div>;
  }
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>

      <Image
        src={fullImageUrl}
        alt={blog.title}
        width={600}
        height={400}
        className="rounded-lg mb-6"
      />

      <div className="prose">
        <ReactMarkdown rehypePlugins={[rehypeRaw]}>
          {markdownContent}
        </ReactMarkdown>
      </div>

      <p className="text-gray-500 mt-6">
        Published on:{" "}
        {blog.date
          ? new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "No date"}
      </p>
    </div>
  )
}

export default page