import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-sky-50">
      <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <h1 className="text-2xl font-bold text-purple-700">Authify</h1>

        <div className="flex items-center gap-4">
          <Link href="/signin" className="font-medium text-gray-700">
            Sign in
          </Link>

          <Link
            href="/signup"
            className="rounded-2xl bg-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid min-h-[75vh] max-w-7xl grid-cols-1 items-center gap-16 px-8 py-16 md:grid-cols-2 md:px-16">
        <div>
          <p className="mb-5 inline-flex rounded-full bg-purple-100 px-5 py-2 text-sm font-medium text-purple-700">
            Secure. Simple. Scalable.
          </p>

          <h2 className="max-w-xl text-5xl font-bold leading-tight text-gray-950 md:text-6xl">
            Authentication made simple for{" "}
            <span className="text-purple-600">modern apps</span>
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Build a clean SaaS authentication system with sign up, sign in,
            logout, protected routes, and user records.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/signup"
              className="rounded-2xl bg-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
            >
              Start Free
            </Link>

            <Link
              href="/signin"
              className="rounded-2xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-purple-100 bg-white/90 p-7 shadow-2xl shadow-purple-100">
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-purple-50 p-5">
              <p className="text-sm font-medium text-gray-500">Users</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-900">1,248</h3>
            </div>

            <div className="rounded-2xl bg-green-50 p-5">
              <p className="text-sm font-medium text-gray-500">Active</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-900">1,037</h3>
            </div>

            <div className="rounded-2xl bg-orange-50 p-5">
              <p className="text-sm font-medium text-gray-500">New</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-900">211</h3>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              "Sarah Johnson",
              "Michael Chen",
              "Emma Davis",
              "Daniel Taylor",
            ].map((name) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div>
                  <p className="font-semibold text-gray-900">{name}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    user@example.com
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}