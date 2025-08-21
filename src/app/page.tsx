export default function Page() {
  return (
    <div className="w-full lg:px-16">
      <div className="bg-amber-300 h-screen flex flex-col ">
        <header className="flex-none font-chela-one py-4 px-4 text-4xl lg:text-5xl">
          news.ai
        </header>
        <div className="w-full h-full flex flex-col items-center justify-center flex-1">
          <div className="-translate-y-full flex flex-col items-center gap-1.5 px-3">
            <p className="text-2xl lg:text-4xl text-center">
              Welcome, quickly read what's the latest news in the Philippines.
            </p>
            <button className="border-3 px-2.5 py-1 text-xl lg:text-2xl hover:border-blue-700 hover:bg-blue-400 hover:opacity-70">
              <a href="/news">Read</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
