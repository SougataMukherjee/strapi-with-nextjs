import axios from 'axios';

const API = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

export async function getTestimonialSliderData() {
  const res = await axios.get(`${API}/api/testimonials?populate=*`);

  const data = res.data.data[0];
  const testimonialsArray = data.testimonial; 

  return testimonialsArray.map((item, index) => {
    const description = item.description ?? '';

    return {
      id: item.order,
      logo: item.logo,
      description,
      paragraphOne: item.paragraphOne ?? undefined,
      paragraphTwo: item.paragraphTwo ?? undefined,
      pragraphThree: item.paragraphThree ?? undefined,
      name: item.name,
      role: item.role,
      clientName: item.clientName,
      authorName: item.authorName,
      authorImage: item.authorImage ?? undefined,
    };
  });
}
