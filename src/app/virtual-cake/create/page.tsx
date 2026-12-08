import { redirect } from "next/navigation";

export default async function VirtualCakeCreateRedirect({
  searchParams,
}: {
  searchParams: Promise<{ cake?: string }>;
}) {
  const { cake } = await searchParams;
  if (cake) {
    redirect(`/virtual-cake/create/cake?cake=${encodeURIComponent(cake)}`);
  }
  redirect("/virtual-cake/create/cake");
}
