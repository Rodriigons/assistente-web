import {useState, useRef, useEffect } from "react";

function App() {
    const [mensagens, setMensagens] = useState([
        {
            autor: "bot",
            texto: "Olá! Sou seu sistema corporativo. Como posso ajudar hoje?"
        },
    ]);
    const [input, setInput] = useState("");
    const [carregando, setCarregando] = useState(false);
    const fimDasMensagensRef = useRef(null);
    
    useEffect(() => {
        fimDasMensagensRef.current?.scrollIntoView({ behavior: "smooth"});
    }, [mensagens, carregando]);

    const enviarMensagem = async (e) => {
        e.preventDefault();
        if (!input.trim() || carregando) return;

        const perguntaAtual = input;
        setInput("");

        setMensagens((prev) => [... prev, { autor: "user", texto: perguntaAtual }]);
        setCarregando(true);

        try {
            const res = await fetch("http://127.0.0.1:8000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ pergunta: perguntaAtual}),
            });

            if (!res.ok) {
                throw new Error("Erro na resposta do servidor");
            }

            const data = await res.json();
            setMensagens((prev) => [...prev, { autor: "bot", texto: data.resposta }]);
        } catch (err) {
            console.error("Erro ao consultar a API:", err)
            setMensagens((prev) => [
                ...prev,
                {
                    autor: "bot",
                    texto: "Não foi possível conectar ao servidor RAG, Verifique se a API está ativa.",
                },
            ]);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-slate-100 p-4 font-sans antialiased text-slate-800">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col h-162.5 overflow-hidden">
               <header className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <div>
                            <h1 className="font-semibold text-slate-900 leading-tight">Assistente RAG Corporativo</h1>
                            <p className="text-xs text-slate-500">Base Vetorial ChromaDB com Gemini 2.5</p>
                        </div>
                    </div>
                    <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full">
                        v2.0
                    </span>
                </header>

                <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
                    {mensagens.map((msg, index) => {
                        const ehUsuario = msg.autor === "user";
                        return (
                            <div
                                key={index}
                                className={`flex ${ehUsuario ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                                        ehUsuario
                                            ? "bg-blue-600 text-white rounded-br-none" 
                                            : "bg-white text-slate-800 rounded-bl-none border border-slate-200" 
                                    }`} 
                                >
                                    {msg.texto}
                                </div>
                            </div>
                        );
                    })}

                    {carregando && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-slate-200 text-slate-500 text-xs px-4 py-2.5 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-2">
                                <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce"></span>
                                <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></span>
                                <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></span>
                                <span className="ml-1 text-slate-600">Consultando base de conhecimento...</span>
                            </div>
                        </div>
                    )}
                    <div ref={fimDasMensagensRef} />
                </div>

                <footer className="p-4 bg-white border-t border-slate-200">
                    <form onSubmit={enviarMensagem} className="flex items-center gap-2">
                        <input 
                            type="text" 
                            value={input} 
                            onChange={(e) => setInput(e.target.value)} 
                            placeholder="Digite sua dúvida sobre o banco ou empresa..." 
                            className="flex-1 px-4 py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-slate-50 focus:bg-white"
                        />
                        <button 
                            type="submit"
                            disabled={carregando || !input.trim()}
                            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white px-5 py-3 rounded-xl text-sm font-medium transition cursor-pointer shadow-sm active:scale-95"
                        >
                            Enviar
                        </button>
                    </form>
                </footer>

            </div>
        </main>
    );
}

export default App;