import BlogList from '@/app/_components/BlogList';
import { getBlogs } from '@/lib/strapi';
import { fetchFooter } from "@/lib/footerStrapi";

export default async function Home() {
  const blogs = await getBlogs();
  const footer= await fetchFooter();
  console.log('footer: ', footer);

  return (
    <main>
      <h1>আমার ব্লগ</h1>
      <BlogList blogs={blogs} footer={footer}/>
    </main>
  );
}

