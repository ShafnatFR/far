import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8 overflow-hidden relative">
      {/* Decorative Orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <main className="max-w-6xl w-full z-10">
        <div className="text-center mb-16 px-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-6 animate-fade-in">
            Premium Food Rescue Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            JAGO AI CONNECT
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Satu platform, beragam peran. Pilih modul Anda untuk mulai memberikan dampak positif hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Penerima",
              desc: "Temukan dan ambil donasi makanan di sekitar Anda.",
              href: "/penerima",
              color: "orange",
              icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            },
            {
              name: "Donatur",
              desc: "Bagikan kelebihan makanan Anda kepada yang membutuhkan.",
              href: "/donatur",
              color: "emerald",
              icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            },
            {
              name: "Relawan",
              desc: "Bantu mengantarkan makanan dari donatur ke penerima.",
              href: "/relawan",
              color: "blue",
              icon: "M13 10V3L4 14h7v7l9-11h-7z"
            },
            {
              name: "Admin",
              desc: "Kelola data, pantau statistik, dan atur performa sistem.",
              href: "/admin",
              color: "zinc",
              icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            }
          ].map((module) => (
            <Link 
              key={module.name} 
              href={module.href}
              className="group relative bg-zinc-900 border border-zinc-800 p-8 rounded-[2rem] hover:bg-zinc-800 transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`h-14 w-14 rounded-2xl bg-${module.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <svg className={`h-7 w-7 text-${module.color}-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={module.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">Modul {module.name}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-8">{module.desc}</p>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-600 group-hover:text-white transition-colors">
                Buka Modul
                <svg className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4 4H3" />
                </svg>
              </div>
              
              {/* Subtle Highlight on Hover */}
              <div className={`absolute inset-x-8 bottom-0 h-1 bg-${module.color}-500 transition-all duration-500 scale-x-0 group-hover:scale-x-100 rounded-full shadow-[0_0_15px_${module.color === 'zinc' ? '#fff' : module.color}]`}></div>
            </Link>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-8"></div>
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.5em]">Powered by Jago AI Engine</p>
        </div>
      </main>
    </div>
  );
}
