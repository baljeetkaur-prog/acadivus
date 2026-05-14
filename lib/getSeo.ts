export async function getSeo(page: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_URL}/api/seo?page=${page}`,
      { cache: "no-store" }
    );

    const data = await res.json();
    return data.data;
  } catch {
    return null;
  }
}