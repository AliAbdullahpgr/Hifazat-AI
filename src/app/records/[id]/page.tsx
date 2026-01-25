import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
import { Navbar } from "~/app/_components/Navbar";
import { RecordDetail } from "./RecordDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecordDetailPage({ params }: PageProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const { id } = await params;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RecordDetail recordId={id} />
      </main>
    </div>
  );
}
