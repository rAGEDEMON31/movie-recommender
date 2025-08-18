// import Link from "next/link";
// export default function Home() {
//   return (
//     <div className="bg-[#0F0F0F] text-white min-h-screen">
//       {/* Header */}
//       <header className="border-b border-gray-800 bg-[#1A1A1A]/50 backdrop-blur-sm sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 flex h-16 items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="bg-red-500 p-1 rounded">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="currentColor"
//                 viewBox="0 0 24 24"
//                 className="w-5 h-5 text-white"
//               >
//                 <path d="M3 22v-20l18 10-18 10z" />
//               </svg>
//             </div>
//             <span className="text-xl font-bold">Cinescope</span>
//           </div>
          
//           <div className="flex items-center gap-4">
//           <a href="/about" className="text-sm font-medium hover:text-red-500">
//               About
//             </a>
//             <Link href={"/auth/signin"}>
//             {/* <button className="px-4 py-2 text-sm font-medium hover:text-red-500" >Sign In</button> */}
//             <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-sm font-medium rounded">
//               Sign In
//             </button>
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         <div className="max-w-7xl mx-auto px-6 py-24">
//           <span className="inline-block px-3 py-1 mb-6 text-sm font-semibold text-red-500 border border-red-500 rounded-full">
//             Personalized Recommendations
//           </span>
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             Discover Your Next{" "}
//             <span className="text-red-500">Favorite Film</span>
//           </h1>
//           <p className="text-lg text-gray-400 mb-8 max-w-2xl">
//             Get personalized movie recommendations powered by advanced AI. Explore millions
//             of films, discover hidden gems, and never run out of great movies to watch.
//           </p>
//           <button className="px-6 py-3 bg-red-500 hover:bg-red-600 text-lg font-medium rounded">
//             Sign Up to Get Started →
//           </button>

//           <div className="flex items-center gap-8 mt-12 text-gray-400">
//             <div>
//               <p className="font-bold text-white">500K+ Users</p>
//             </div>
//             <div>
//               <p className="font-bold text-white">100M+ Ratings</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CineScope() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // All hooks must be at the top, before any return!
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect unauthenticated users to sign-in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="bg-[#0F0F0F] min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null; // Don't render anything while redirecting
  }

  const getRecommendations = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/recommend", { // changed from http://localhost:5000/recommend
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      setRecommendations(data.recommendations || []);
      setMessage(data.message || "");
    } catch (err) {
      console.error(err);
      alert("Error fetching recommendations");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#0F0F0F] min-h-screen flex flex-col font-sans text-white">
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
            <Link href="/about" className="text-sm font-medium hover:text-red-500">
              About
            </Link>
            <Link
              href="/myinfo"
              className="text-sm font-medium hover:text-red-500"
            >
              My Info
            </Link>
            {/* Show logout if logged in, otherwise show Sign In */}
            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                className="px-4 py-2 bg-gray-700 hover:bg-red-600 text-sm font-medium rounded transition"
              >
                Logout
              </button>
            ) : (
              <Link href={"/auth/signin"}>
                <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-sm font-medium rounded">
                  Sign In
                </button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero/Search Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-[#18181b] via-[#0F0F0F] to-[#1A1A1A]">
        <span className="inline-block px-3 py-1 mb-6 text-sm font-semibold text-red-500 border border-red-500 rounded-full">
          AI Movie Recommender
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center drop-shadow">
          Find Your Next{" "}
          <span className="text-red-500">Favorite Movie</span>
        </h1>
        <p className="text-lg text-gray-400 mb-10 text-center max-w-2xl">
          Get instant, personalized movie recommendations powered by advanced AI.
          Search by mood, genre, or anything you like!
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl mb-8">
          <input
            type="text"
            placeholder="What would you like to watch today?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-5 py-3 rounded-lg bg-[#18181b] border border-[#232323] text-white focus:outline-none focus:ring-2 focus:ring-red-500 text-lg shadow"
          />
          <button
            onClick={getRecommendations}
            disabled={loading}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg text-lg shadow transition disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
                Loading...
              </span>
            ) : (
              "Find Movies"
            )}
          </button>
        </div>

        {/* AI Recommendation Message */}
        {message && (
          <div className="bg-[#1a1a1a] border border-[#232323] rounded-xl shadow-lg p-8 max-w-2xl w-full mb-8">
            <h2 className="text-2xl font-bold mb-2 text-white flex items-center gap-2">
              <span role="img" aria-label="target">
                🎯
              </span>{" "}
              CineScope Recommends
            </h2>
            <p className="text-gray-300">{message}</p>
          </div>
        )}

        {/* Movie List */}
        {recommendations.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-5xl mt-4">
            {recommendations.map((m, i) => (
              <div
                key={i}
                className="bg-[#18181b] border border-[#232323] rounded-xl shadow-lg p-5 flex flex-col items-center hover:scale-[1.03] transition-transform"
              >
                {m.poster_url && (
                  <img
                    src={m.poster_url}
                    alt={m.title}
                    className="w-full h-64 object-cover rounded-lg mb-4 shadow"
                  />
                )}
                <h3 className="text-lg font-bold mb-2 text-center">
                  {m.title}
                </h3>
                <p
                  className="text-gray-400 text-sm text-center break-words line-clamp-4 overflow-hidden"
                  style={{ wordBreak: "break-word" }}
                >
                  {Array.isArray(m.overview) ? m.overview.join(" ") : m.overview || "No overview available."}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
     
       {/* Footer */}
      <footer className="mt-auto py-6 border-t border-[#232323] text-center text-gray-500 text-sm bg-[#18181b]">
        © {new Date().getFullYear()} CineScope. All Rights Reserved.
      </footer>
    </div>
  );
}