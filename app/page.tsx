export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center space-y-8">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30">
          <span className="text-4xl">👋</span>
        </div>

        <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
          Hi there!
        </h1>

        <p className="text-xl text-slate-300 max-w-md mx-auto leading-relaxed">
          Welcome to this Next.js application. It&apos;s great to see you here.
        </p>

        <div className="flex gap-4 justify-center pt-4">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 transition-colors font-medium shadow-lg shadow-purple-600/25"
          >
            Next.js Docs
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-slate-600 hover:border-slate-400 transition-colors font-medium"
          >
            Tailwind Docs
          </a>
        </div>
      </div>

      <footer className="absolute bottom-8 text-slate-500 text-sm">
        Built with Next.js 14 &amp; Tailwind CSS
      </footer>
    </main>
  );
}
