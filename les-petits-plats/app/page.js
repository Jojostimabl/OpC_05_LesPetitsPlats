import HomePageClient from "./HomePageClient";

export default async function Home({ searchParams }) {
  const resolvedSearchParams = await searchParams;

  return <HomePageClient initialSearchParams={resolvedSearchParams} />;
}
