import { useState } from 'react';

export default function GamerMusicChatSite() {
  const [messages, setMessages] = useState([
    { user: 'RushX', text: 'Salve galera 🔥' },
    { user: 'NeonKill', text: 'Player tocando muito!' },
  ]);

  const [input, setInput] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      {
        user: 'Você',
        text: input,
      },
    ]);

    setInput('');
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-cyan-900 opacity-80"></div>

      <header className="relative z-10 flex items-center justify-between p-5 border-b border-cyan-500/30 backdrop-blur-md">
        <h1 className="text-3xl md:text-5xl font-black text-cyan-400 tracking-widest drop-shadow-[0_0_15px_#00ffff] animate-pulse">
          NEXUS WAVE
        </h1>

        <button className="bg-cyan-400 text-black px-5 py-2 rounded-2xl font-black shadow-[0_0_20px_#00ffff] hover:scale-105 transition">
          ONLINE
        </button>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        <section className="lg:col-span-2 bg-white/5 border border-cyan-500/20 rounded-3xl p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.25)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-cyan-300">CHAT AO VIVO</h2>

            <span className="bg-red-500 px-3 py-1 rounded-full text-sm animate-pulse">
              ● LIVE
            </span>
          </div>

          <div className="h-[450px] overflow-y-auto space-y-4 pr-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className="bg-black/50 border border-purple-500/30 rounded-2xl p-4"
              >
                <div className="font-bold text-cyan-400 text-lg">
                  {msg.user}
                </div>
                <div className="text-gray-200 mt-1 break-words">
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 bg-black/60 border border-cyan-500/30 rounded-2xl px-4 py-3 outline-none focus:border-cyan-400"
            />

            <button
              onClick={sendMessage}
              className="bg-cyan-400 hover:bg-cyan-300 text-black font-black px-6 rounded-2xl shadow-[0_0_20px_#00ffff] transition"
            >
              ENVIAR
            </button>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="bg-white/5 border border-purple-500/20 rounded-3xl p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(168,85,247,0.25)]">
            <h2 className="text-2xl font-bold text-purple-300 mb-4">
              PLAYER DE MÚSICA
            </h2>

            <audio controls className="w-full rounded-xl">
              <source src="" type="audio/mpeg" />
            </audio>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.25)]">
            <h2 className="text-2xl font-bold text-cyan-300 mb-4">
              UPLOAD DE ARQUIVOS
            </h2>

            <label className="block w-full bg-cyan-400 text-center text-black font-black py-3 rounded-2xl cursor-pointer hover:bg-cyan-300 transition shadow-[0_0_20px_#00ffff]">
              ESCOLHER ARQUIVO
              <input
                type="file"
                onChange={handleUpload}
                className="hidden"
              />
            </label>

            {uploadedFile && (
              <div className="mt-4 bg-black/50 border border-cyan-500/20 rounded-2xl p-3 text-sm text-cyan-300 break-all">
                Arquivo selecionado: {uploadedFile}
              </div>
            )}
          </div>
        </aside>
      </main>

      <footer className="relative z-10 text-center py-5 text-gray-400 border-t border-cyan-500/20 mt-6">
        © 2026 NEXUS WAVE
      </footer>
    </div>
  );
}
