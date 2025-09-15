
export async function getBlogs() {
  try {

    const baseUrl = process.env.STRAPI_URL || 'http://localhost:1337';
    const response = await fetch(`${baseUrl}/api/posts?populate=*`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('ডেটা লোড করতে সমস্যা হচ্ছে');
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('API Error:', error);
    return []; 
  }
}

export async function getBlogBySlug(slug) {
  const res = await fetch(
    `http://localhost:1337/api/posts?filters[slug][$eq]=${slug}&populate=image`,
    { next: { revalidate: 10 } }
  );
  const data = await res.json();
  return data.data?.[0] || null;
}