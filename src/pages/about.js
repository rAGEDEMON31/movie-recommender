import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function About() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Handle Home click: redirect to /home if authenticated, else to /
  const handleHomeClick = (e) => {
    e.preventDefault();
    if (status === "authenticated") {
      router.push("/home");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="bg-[#0F0F0F] text-white min-h-screen font-sans flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#1A1A1A]/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-500 p-1 rounded">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-white"
              >
                <path d="M3 22v-20l18 10-18 10z" />
              </svg>
            </div>
            <span className="text-xl font-bold">Cinescope</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              onClick={handleHomeClick}
              className="text-sm font-medium hover:text-red-500 cursor-pointer"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-[#18181b] via-[#0F0F0F] to-[#1A1A1A]">
        <div className="max-w-2xl w-full bg-[#18181b]/90 border border-[#232323] rounded-2xl shadow-2xl p-10 flex flex-col items-center">
          <span className="inline-block px-4 py-1 mb-4 text-base font-semibold text-red-500 border border-red-500 rounded-full">
            About the Creator
          </span>
          <h1 className="text-4xl font-bold mb-4 text-center drop-shadow">
            Hi, I&#39;m <span className="text-red-500">Kunal Sampat</span>
          </h1>
          <p className="text-lg text-gray-300 mb-6 text-center">
            I built{" "}
            <span className="text-red-500 font-semibold">Cinescope</span> to make
            movie nights effortless and exciting for everyone.Whether you&#39;re with
            family, friends, or enjoying a solo binge. Just tell us what kind of
            movie you&#39;re in the mood for, and our AI will recommend the perfect
            picks tailored to your taste.
          </p>
          <p className="text-gray-400 text-center mb-8">
            From heartwarming family classics to thrilling late-night adventures,
            Cinescope is your personal movie guide. Discover hidden gems, explore
            new genres, and never run out of great films to watch. Your next
            favorite movie is just a search away!
          </p>
          
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-[#232323] text-center text-gray-500 text-sm bg-[#18181b]">
        © {new Date().getFullYear()} Cinescope. Built by Kunal Sampat.
      </footer>
    </div>
  );
}