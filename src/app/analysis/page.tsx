import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
import { Navbar } from "~/app/_components/Navbar";
import { AnalysisContent } from "./AnalysisContent";

export default async function AnalysisPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnalysisContent />
      </main>
    </div>
  );
}
