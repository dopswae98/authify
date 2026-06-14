export default function SessionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-sky-50 p-10">
      <h1 className="heading-font text-4xl font-bold text-gray-950">
        Sessions
      </h1>
      <p className="mt-3 text-gray-600">View login sessions and activity.</p>

      <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-6 shadow-xl">
        <h2 className="heading-font text-2xl font-bold">Active Sessions</h2>
        <p className="mt-2 text-gray-500">
          Current active session: 1
        </p>
      </div>
    </main>
  );
}