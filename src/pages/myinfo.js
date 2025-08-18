import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Link from "next/link";

const fallbackImage = "/user-fallback.png"; // Place your fallback image in the public/ directory

export default function MyInfo() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect unauthenticated users to sign-in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/auth/signin");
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
    return null;
  }

  // Use fallback image if session.user.image is missing or null
  const userImage =
    session?.user?.image && session.user.image !== "None"
      ? session.user.image
      : fallbackImage;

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
            <Link href="/home" className="text-sm font-medium hover:text-red-500">
              Home
            </Link>
          </div>
        </div>
      </header>

      {/* User Info Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="bg-[#18181b] border border-[#232323] rounded-2xl shadow-2xl p-10 w-full max-w-md flex flex-col items-center">
          <span className="inline-block px-4 py-1 mb-4 text-base font-semibold text-red-500 border border-red-500 rounded-full">
            My Info
          </span>
          <h1 className="text-3xl font-bold mb-4 text-center">Your Profile</h1>
          <div className="mb-6 text-center">
            <p className="text-lg font-semibold mb-2">
              {session?.user?.name || "No Name"}
            </p>
            <p className="text-gray-400 mb-2">
              {session?.user?.email || "No Email"}
            </p>
            <img
              src={userImage}
              alt="Profile"
              className="w-24 h-24 rounded-full mx-auto border-2 border-red-500 shadow mb-2 bg-white object-cover"
            />
          </div>
          <p className="text-gray-400 text-center">
            Welcome to CineScope! Here you can view your account details. More features coming soon.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-[#232323] text-center text-gray-500 text-sm bg-[#18181b]">
        © {new Date().getFullYear()} CineScope. All Rights Reserved.
      </footer>
    </div>
  );
}