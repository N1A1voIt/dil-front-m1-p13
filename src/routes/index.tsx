import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Gondor Chic — L'élégance du Gondor" },
      { name: "description", content: "Entrez dans la citadelle. Étoffes, parures et atours de Minas Tirith aux quatre royaumes." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Cinzel:wght@400;500;600;700&display=swap" },
    ],
  }),
});

function Index() {
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("Aragorn II");
  const [password, setPassword] = useState("password");

  const serif = { fontFamily: "'Cormorant Garamond', serif" };
  const display = { fontFamily: "'Cinzel', serif" };

  return (
    <div
      className="min-h-screen w-full relative overflow-hidden flex flex-col"
      style={{
        backgroundColor: "#f1ead5",
        backgroundImage:
          "radial-gradient(ellipse at 30% 40%, rgba(180,150,90,0.18), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(140,100,50,0.12), transparent 55%), repeating-linear-gradient(135deg, rgba(150,110,60,0.04) 0px, rgba(150,110,60,0.04) 2px, transparent 2px, transparent 9px)",
        color: "#5b4528",
      }}
    >
      {/* Top header */}
      <header className="relative z-20 flex items-center justify-between gap-4 px-4 sm:px-8 py-4 sm:py-5 text-[10px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase" style={{ ...display, color: "#6b5230" }}>
        <span className="flex items-center gap-2">
          <CornerMark /> Minas Tirith
        </span>
        <span className="hidden md:block">Anno IV — du deuxième âge</span>
        <span className="flex items-center gap-2">
          Établi 3019 <CornerMark flip />
        </span>
      </header>

      {/* Decorative tower illustration on right */}
      <Tower />

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-start px-6 sm:px-12 md:px-24 pt-8 pb-12 w-full max-w-[640px]">
        <Shield />

        <h1
          className="mt-6 leading-[0.95] tracking-[0.04em]"
          style={{
            ...display,
            fontWeight: 600,
            fontSize: "clamp(48px, 9vw, 110px)",
            color: "transparent",
            background: "linear-gradient(180deg, #8a6a3a 0%, #5a3f1f 60%, #3d2a14 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            textShadow: "0 1px 0 rgba(255,240,210,0.5)",
            filter: "drop-shadow(0 2px 1px rgba(60,40,15,0.25))",
          }}
        >
          GONDOR<br />CHIC
        </h1>

        <p className="mt-8 italic text-[22px]" style={{ ...serif, color: "#6b5230" }}>
          «&nbsp;<em>L'élégance du Gondor.</em>&nbsp;»
        </p>
        <p className="mt-1 text-[15px]" style={{ ...serif, color: "#7a6240" }}>
          De Minas Tirith aux quatre royaumes — étoffes, parures et atours.
        </p>

        {/* Login card */}
        <div
          className="mt-10 w-full max-w-[440px] relative px-9 pt-12 pb-8"
          style={{
            backgroundColor: "#f6efd7",
            border: "1px solid #c9b487",
            boxShadow: "0 1px 0 rgba(255,250,235,0.9) inset, 0 12px 30px -18px rgba(80,55,20,0.35)",
          }}
        >
          {/* Wax seal */}
          <div
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-12 flex items-center justify-center"
            style={{
              background: "radial-gradient(ellipse at 35% 30%, #c98b4a, #8a4a1c 70%, #5e3010)",
              borderRadius: "50% / 55%",
              boxShadow: "0 4px 8px -2px rgba(60,30,10,0.5), inset 0 -2px 4px rgba(0,0,0,0.3), inset 0 2px 3px rgba(255,200,150,0.4)",
            }}
          >
            <span style={{ ...display, color: "#f1ead5", fontSize: 11, fontWeight: 700 }}>G</span>
          </div>

          <div className="text-center">
            <p className="text-[12px] tracking-[0.35em] uppercase" style={{ ...display, color: "#8a6a3a", fontWeight: 500 }}>
              Entrer dans la citadelle
            </p>
            <p className="mt-2 italic text-[13px]" style={{ ...serif, color: "#7a6240" }}>
              Identifiez-vous pour accéder à votre garde-robe.
            </p>
          </div>

          <form className="mt-7 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase mb-2" style={{ ...display, color: "#8a6a3a" }}>
                E-mail
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 outline-none text-[15px]"
                style={{
                  ...serif,
                  background: "#fbf6e3",
                  border: "1px solid #c9b487",
                  color: "#3d2a14",
                  boxShadow: "inset 0 1px 2px rgba(120,90,40,0.15)",
                }}
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase mb-2" style={{ ...display, color: "#8a6a3a" }}>
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-11 outline-none text-[15px]"
                  style={{
                    ...serif,
                    background: "#fbf6e3",
                    border: "1px solid #c9b487",
                    color: "#3d2a14",
                    boxShadow: "inset 0 1px 2px rgba(120,90,40,0.15)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  style={{ color: "#8a6a3a" }}
                  aria-label="Afficher le mot de passe"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-3 py-3.5 tracking-[0.4em] uppercase text-[12px] relative transition-transform active:translate-y-[1px]"
              style={{
                ...display,
                color: "#f6e9c8",
                fontWeight: 600,
                background: "linear-gradient(180deg, #b07a3e 0%, #8a5524 45%, #6a3d16 100%)",
                border: "1px solid #5e3010",
                borderRadius: "4px",
                boxShadow:
                  "inset 0 1px 0 rgba(255,210,160,0.5), inset 0 -2px 4px rgba(0,0,0,0.25), 0 6px 14px -8px rgba(80,40,10,0.6)",
                textShadow: "0 1px 1px rgba(0,0,0,0.4)",
              }}
            >
              S'identifier
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 mt-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 sm:px-8 py-4 sm:py-5 text-[10px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase" style={{ ...display, color: "#6b5230" }}>
        <span className="flex items-center gap-2">
          <CornerMark /> S.A. 3019 — Gondor Chic
        </span>
        <span className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2">
          <a href="#" className="hover:opacity-70">Mentions légales</a>
          <a href="#" className="hover:opacity-70">Confidentialité</a>
          <a href="#" className="hover:opacity-70">Contact</a>
          <CornerMark flip />
        </span>
      </footer>
    </div>
  );
}

function CornerMark({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
      <path d="M1 1 L1 6 M1 1 L6 1" stroke="#8a6a3a" strokeWidth="1" fill="none" />
      <path d="M1 15 L1 10 M1 15 L6 15" stroke="#8a6a3a" strokeWidth="1" fill="none" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="56" height="64" viewBox="0 0 56 64" fill="none">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a87a42" />
          <stop offset="1" stopColor="#5e3a14" />
        </linearGradient>
      </defs>
      <path d="M4 6 L28 2 L52 6 L52 30 C52 46 40 56 28 62 C16 56 4 46 4 30 Z" fill="url(#sg)" stroke="#3d2a14" strokeWidth="1" />
      <path d="M28 18 L28 42 M28 18 C24 22 22 26 22 30 M28 18 C32 22 34 26 34 30 M28 26 C25 28 23 30 22 33 M28 26 C31 28 33 30 34 33" stroke="#f1ead5" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="16" r="2" fill="#f1ead5" />
    </svg>
  );
}

function Tower() {
  return (
    <svg
      className="hidden lg:block absolute right-[6%] top-[40%] opacity-40 pointer-events-none"
      width="180"
      height="340"
      viewBox="0 0 180 340"
      fill="none"
      stroke="#a8864a"
      strokeWidth="0.8"
    >
      <path d="M70 40 L70 20 L90 10 L110 20 L110 40" />
      <path d="M65 40 L115 40 L115 60 L65 60 Z" />
      <path d="M70 60 L70 200 L110 200 L110 60" />
      <rect x="82" y="90" width="6" height="14" />
      <rect x="92" y="90" width="6" height="14" />
      <rect x="82" y="120" width="6" height="14" />
      <rect x="92" y="120" width="6" height="14" />
      <rect x="82" y="150" width="6" height="14" />
      <rect x="92" y="150" width="6" height="14" />
      <path d="M55 200 L125 200 L125 220 L55 220 Z" />
      <path d="M30 220 L150 220 L150 240 L30 240 Z" />
      <path d="M10 240 L170 240 L170 280 L10 280 Z" />
      <path d="M10 280 L170 280 M10 290 L170 290 M10 300 L170 300 M10 310 L170 310 M10 320 L170 320" />
      <path d="M30 240 L30 320 M50 240 L50 320 M70 240 L70 320 M90 240 L90 320 M110 240 L110 320 M130 240 L130 320 M150 240 L150 320" />
    </svg>
  );
}
