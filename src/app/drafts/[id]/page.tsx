import { DraftDetailContent } from "@/components/pages/DraftDetailContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DraftDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <DraftDetailContent id={id} />;
}
