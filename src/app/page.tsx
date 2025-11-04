"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { signIn, signOut, useSession } from "next-auth/react";
import Head from "next/head";

export default function HomePage() {
  const { data: session } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => (await api.get("/posts")).data.slice(0, 5),
  });

  return (
    <>
      <Head>
        <title>Public Posts | Google Login</title>
        <meta name="description" content="Practice fullstack app with Google OAuth" />
      </Head>

      <main className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Public Posts Dashboard</h1>

        {session ? (
          <>
            <p className="mb-2">Logged in as {session.user?.name}</p>
            <button
              onClick={() => signOut()}
              className="px-3 py-1 bg-gray-300 rounded-md"
            >
              Sign out
            </button>
          </>
        ) : (
          <button
            onClick={() => signIn("google")}
            className="px-3 py-1 bg-blue-500 text-white rounded-md"
          >
            Login with Google
          </button>
        )}

        {isLoading && <p>Loading...</p>}
        {data && (
          <ul className="mt-4 space-y-3">
            {data.map((post: any) => (
              <li key={post.id} className="border p-3 rounded-md shadow-sm">
                <h2 className="font-semibold">{post.title}</h2>
                <p className="text-sm text-gray-700">{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
