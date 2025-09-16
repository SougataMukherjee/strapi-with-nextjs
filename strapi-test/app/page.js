import BlogList from '@/app/_components/BlogList';
import { getBlogs } from '@/lib/strapi';
import { fetchFooter } from "@/lib/footerStrapi";
import { getTestimonialSliderData } from '@/lib/testimonialStrapi';

export default async function Home() {
  const blogs = await getBlogs();
  const footer= await fetchFooter();
  const testimonials=await getTestimonialSliderData()
  console.log('footer: ', footer);
  console.log('testimonials: ', testimonials);

  return (
    <main>
      <h1>আমার ব্লগ</h1>
      <BlogList blogs={blogs} footer={footer}/>
    </main>
  );
}

