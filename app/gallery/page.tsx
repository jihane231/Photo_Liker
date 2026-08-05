import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Navbar from "../components/Navbar";
import PhotoGrid from "../components/PhotoGrid";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <Navbar username={session.username} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Explorer les photos
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Découvrez une sélection de superbes photographies depuis Unsplash. Likez vos favorites.
          </p>
        </div>

        <PhotoGrid />
      </main>

      <footer className="border-t border-gray-200/60 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-400">
          PhotoLiker Challenge • Propulsé par Unsplash API & LevelDB
        </div>
      </footer>
    </div>
  );
}
