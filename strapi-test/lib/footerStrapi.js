import axios from "axios";

const API = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

export async function fetchFooter() {

  const res = await axios.get(`${API}/api/footers?populate=*`);
  return normalizeFooterResponse(res.data);
}

function normalizeFooterResponse(apiData) {

  const item = Array.isArray(apiData.data) ? apiData.data[0] : apiData.data;
  const attrs = item?.attributes ?? item ?? {};
  console.log('attrs: ', item,attrs);

  const social_icons = (attrs.social_icons || []).map((s) => {

    const iconUrl =
      s?.icon?.data?.attributes?.url ||
      s?.icon?.attributes?.url ||
      s?.icon?.url ||
      null;
    return {
      name: s?.name,
      link: s?.link,
      iconUrl: iconUrl ? (iconUrl.startsWith("http") ? iconUrl : `${API}${iconUrl}`) : null,
    };
  });

  const phone_numbers = (attrs.phone_numbers || []).map((p) => ({
    country: p?.country,
    number: p?.number,
  }));

  return {
    title: attrs.title || "",
    social_icons,
    phone_numbers,
  };
}
