import { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([
    { user: "ShadowX", text: "Essa música tá insana 🔥", side: "left" },
    { user: "CyberRush", text: "Ativa o modo bass boosted 😈", side: "right" },
  ]);

  const [input, setInput] = useState("");
  const [showAuth, setShowAuth] = useState(true);
  const [isLogin, setIsLogin] = useState(true);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { user: "Você", text: input, side: "right" },
    ]);

    setInput("");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {showAuth && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-md border border-cyan-500">
            <h1 className="text-4xl font-black text-cyan-400 text-center mb-6">
              NEXUS WAVE
            </h1>

            {!isLogin && (
              <input
                placeholder="Nome completo"
                className="w-full p-3 rounded-xl bg-black border border-fuchsia-500 mb-3"
              />
            )}

            <input
              placeholder="CPF"
              className="w-full p-3 rounded-xl bg-black border border-cyan-500 mb-3"
            />

            <input
              type="password"
              placeholder="Senha"
              className="w-full p-3 rounded-xl bg-black border border-cyan-500 mb-3"
            />

            <button
              onClick={() => setShowAuth(false)}
              className="w-full bg-cyan-500 text-black py-3 rounded-xl font-black"
            >
              {isLogin ? "ENTRAR" : "CRIAR CONTA"}
            </button>

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="mt-4 text-sm text-zinc-400 w-full"
            >
              {isLogin
                ? "Criar conta"
                : "Já possui conta? Fazer login"}
            </button>
          </div>
        </div>
      )}

      <h1 className="text-5xl font-black text-cyan-400 mb-6">
        NEXUS WAVE
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-950 rounded-3xl border border-cyan-500 p-5">
          <div className="h-[400px] overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-4 rounded-2xl max-w-[80%] ${
                  msg.side === "right"
                    ? "ml-auto border border-cyan-500"
                    : "border border-fuchsia-500"
                }`}
              >
                <p className="font-bold">{msg.user}</p>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Digite sua mensagem..."
              className="flex-1 p-3 rounded-xl bg-black border border-cyan-500"
            />

            <button
              onClick={sendMessage}
              className="bg-cyan-500 text-black px-6 rounded-xl font-black"
            >
              ENVIAR
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-950 rounded-3xl border border-fuchsia-500 p-5">
            <h2 className="text-2xl font-black text-fuchsia-400 mb-4">
              PLAYER
            </h2>

            <audio controls className="w-full">
              <source src="" type="audio/mpeg" />
            </audio>
          </div>

          <div className="bg-zinc-950 rounded-3xl border border-cyan-500 p-5">
            <h2 className="text-2xl font-black text-cyan-400 mb-4">
              UPLOAD
            </h2>

            <input type="file" accept="audio/*" className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
