import Image from "next/image";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import LoginForm from "../components/LoginForm";

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/gallery");
  }

  return (
    <main className="min-h-screen w-full flex bg-gray-50/50">
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 sm:p-12 xl:p-20 z-10 bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white font-bold text-lg shadow-xs">
            P
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">
            PhotoLiker
          </span>
        </div>

        <div className="max-w-md w-full mx-auto my-auto py-12">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-3">
              Welcome back
            </h1>
            <p className="text-gray-500 text-sm sm:text-base">
              Welcome back! Please enter your details.
            </p>
          </div>

          <LoginForm />
        </div>

        <div className="text-xs text-gray-400">
          © {new Date().getFullYear()} PhotoLiker Inc. All rights reserved.
        </div>
      </div>

      <div className="hidden lg:block lg:w-1/2 relative p-8">
        <div className="absolute inset-8 rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop"
            alt="Hero image"
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          <div className="absolute bottom-12 left-12 right-12 backdrop-blur-md bg-white/20 p-8 rounded-2xl border border-white/30 text-white shadow-lg animate-float-slower">
            <p className="text-lg font-medium leading-relaxed mb-6 drop-shadow-xs">
              &ldquo;We&apos;ve been using Untitled to kick start every new project and can&apos;t imagine working without it.&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white text-base">Andi Lane</h4>
                <p className="text-sm text-white/80">Founder, Catalog</p>
                <p className="text-xs text-white/60">Web Design Agency</p>
              </div>

              <div className="flex items-center gap-1 text-amber-300">
                {"★★★★★".split("").map((star, i) => (
                  <span key={i} className="text-sm">{star}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
