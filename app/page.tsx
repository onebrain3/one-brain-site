export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F172A]">
        <span className="text-2xl font-bold text-white">1B</span>
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-[#0F172A]">One Brain</h1>
      <p className="mt-3 text-lg text-[#94A3B8]">Focus on what matters.</p>
      <a
        href="https://apps.apple.com"
        className="mt-8 inline-flex items-center rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-80"
      >
        Download on the App Store
      </a>
    </main>
  );
}
