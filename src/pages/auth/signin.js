import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function SignIn() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/home");
    }
  }, [status, router]);

  // Optionally show a loading state while checking session
  if (status === "loading") {
    return (
      <div className="bg-[#0F0F0F] min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#0F0F0F] via-[#18181b] to-[#1A1A1A] min-h-screen flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-gray-800 bg-[#1A1A1A]/50 backdrop-blur-sm sticky top-0 z-50">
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
          <div>
            <Link href={"/"}>
              <button className="px-4 py-2 text-sm font-medium hover:text-red-500">
                Home
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Centered Sign In Card */}
      <div className="flex flex-1 items-center justify-center">
        <div className="bg-[#18181b]/90 rounded-2xl shadow-2xl border border-[#232323] p-12 w-full max-w-lg flex flex-col items-center transition-transform hover:scale-[1.02] duration-200">
          <span className="inline-block px-4 py-1 mb-4 text-base font-semibold text-red-500 border border-red-500 rounded-full">
            Welcome Back
          </span>
          <h1 className="text-4xl font-bold mb-2 text-white text-center drop-shadow">
            Sign in to Cinescope
          </h1>
          <p className="text-gray-400 mb-8 text-center text-lg">
            Unlock personalized movie recommendations and discover your next
            favorite film.
          </p>
          <div className="flex flex-col gap-4 w-full">
            <button
              onClick={() => signIn("google")}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white text-[#0F0F0F] font-semibold rounded hover:bg-gray-200 transition text-lg shadow"
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48">
                <g>
                  <path
                    fill="#4285F4"
                    d="M44.5 20H24v8.5h11.7C34.7 33.1 30.1 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8.1 2.9l6.1-6.1C34.5 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.2-4z"
                  />
                  <path
                    fill="#34A853"
                    d="M6.3 14.7l7 5.1C15.5 16.1 19.4 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.1-6.1C34.5 6.5 29.6 4 24 4c-7.1 0-13.1 4.1-16.1 10.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M24 44c5.6 0 10.5-1.9 14.3-5.1l-6.6-5.4C29.7 35.5 27 36.5 24 36.5c-6.1 0-10.7-3.9-12.5-9.1l-7 5.4C6.9 39.9 14.7 44 24 44z"
                  />
                  <path
                    fill="#EA4335"
                    d="M44.5 20H24v8.5h11.7c-1.1 3.1-4.2 6.5-11.7 6.5-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8.1 2.9l6.1-6.1C34.5 6.5 29.6 4 24 4c-7.1 0-13.1 4.1-16.1 10.7l7 5.1C15.5 16.1 19.4 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.1-6.1C34.5 6.5 29.6 4 24 4c-7.1 0-13.1 4.1-16.1 10.7z"
                  />
                </g>
              </svg>
              Sign in with Google
            </button>
            <button
              onClick={() => signIn("github")}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-[#23272F] text-white font-semibold rounded hover:bg-[#1b1f23] transition text-lg shadow"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.99.01 1.99.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.67.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
              </svg>
              Sign in with GitHub
            </button>
          </div>
          <p className="text-gray-500 text-xs mt-8 text-center">
            By signing in, you agree to our{" "}
            <a
              href="#"
              className="text-red-500 hover:underline"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="text-red-500 hover:underline"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
