// Arquivo: src/app/page.jsx

"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const savedClicks = localStorage.getItem("clicks");
    if (savedClicks) {
      setClicks(Number(savedClicks));
    }
  }, []);

  const mensagensAmor = [
    "✨ Seu clique foi enviado com amor!",
    "💭 Ela pensou em você de novo!",
    "❤️ Um pedacinho de saudade voou até você!",
    "💌 Cada clique é um abraço de longe!",
  ];

  const handleClick = async () => {
    setLoading(true);
    setMensagem("");
    try {
      const res = await fetch("/api/enviar-email", { method: "POST" });
      if (res.ok) {
        const novaQtd = clicks + 1;
        setClicks(novaQtd);
        localStorage.setItem("clicks", novaQtd.toString());
        const msgAleatoria =
          mensagensAmor[Math.floor(Math.random() * mensagensAmor.length)];
        setMensagem(msgAleatoria);
      } else {
        setMensagem("⚠️ Ocorreu um erro... tente novamente.");
      }
    } catch (error) {
      setMensagem("⚠️ Erro na conexão.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-between text-center px-4">
        <main className="flex flex-col items-center justify-center flex-grow">
          {/* AUMENTANDO O ESPAÇO AQUI */}
          <h1 className="text-4xl font-semibold text-rose-700 mb-12 animate-fadeIn">
            Botão da Saudade 💖
          </h1>

          {/* E AUMENTANDO O ESPAÇO AQUI TAMBÉM */}
          <div className="relative mb-12">
            <div className="heart animate-pulseHeart"></div>
          </div>

          {/* BOTÃO COM A COR DO CORAÇÃO E EFEITOS MELHORADOS */}
          <button
            onClick={handleClick}
            disabled={loading}
            className={`
              px-10 py-5 text-lg rounded-full shadow-lg text-white font-medium 
              transition-all duration-300 ease-in-out
              transform hover:scale-105 hover:shadow-xl active:scale-95
              bg-rose-600 
              disabled:bg-rose-400 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-md
            `}
          >
            {loading ? "Enviando..." : "Senti sua falta ❤️"}
          </button>

          {/* E MAIS ESPAÇO AQUI */}
          <div className="h-8 mt-8">
            {mensagem && (
              <p className="text-rose-800 font-medium animate-fadeIn">
                {mensagem}
              </p>
            )}
          </div>

          <p className="mt-10 text-sm text-rose-700 italic">
            Total de cliques enviados: {clicks}
          </p>
        </main>

        <footer className="py-6 text-sm text-rose-700 opacity-90 animate-fadeIn flex flex-col items-center">
          <p>
            Desenvolvido com muito carinho por{" "}
            <span className="font-medium text-rose-800">Pedro Fragoso</span>, te
            amo ❤️
          </p>
          <span className="mt-2 text-lg animate-floatingHeart">💞</span>
        </footer>
      </div>

      {/* Os estilos permanecem os mesmos, pois já estavam perfeitos */}
      <style jsx global>{`
        @import "https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css";

        body {
          background-image: linear-gradient(
            to bottom right,
            #fdf2f8,
            #fecdd3,
            #fda4af
          );
        }

        @keyframes pulseHeart {
          0% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.1);
          }
          50% {
            transform: scale(0.95);
          }
          75% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-pulseHeart {
          animation: pulseHeart 1.2s infinite;
        }

        .heart {
          width: 80px;
          height: 80px;
          background-color: #e11d48; /* Esta é a cor rose-600 */
          position: relative;
          transform: rotate(-45deg);
          margin: auto;
        }
        .heart::before,
        .heart::after {
          content: "";
          width: 80px;
          height: 80px;
          background-color: #e11d48;
          border-radius: 50%;
          position: absolute;
        }
        .heart::before {
          top: -40px;
          left: 0;
        }
        .heart::after {
          left: 40px;
          top: 0;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes floatingHeart {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .animate-floatingHeart {
          animation: floatingHeart 2.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
