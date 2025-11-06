import Details from "@/components/Details";

async function page({ params }) {
  params = await params;

  return <Details id={params.id} />;
}

export default page;
