"use client";

import { useState } from "react";
import { Search, Lightbulb, BookOpen, AlertCircle, PenLine, CheckCircle } from "lucide-react";
import { buscarResposta, Resposta } from "@/data/duvidas";

const exemplos = [
  "Como resolver log₂(8)?",
  "O que é a base do logaritmo?",
  "Como usar a propriedade do produto?",
  "O que é logaritmo natural?",
  "Como resolver equação logarítmica?",
];

export default function CentralDuvidas() {
  const [duvida, setDuvida] = useState("");
  const [resposta, setResposta] = useState<Resposta | null | "not_found">(null);
  const [loading, setLoading] = useState(false);

  function buscar(texto?: string) {
    const query = texto ?? duvida;
    if (!query.trim()) return;
    setLoading(true);
    setDuvida(query);

    // Simulamos um pequeno delay para UX
    setTimeout(() => {
      const r = buscarResposta(query);
      setResposta(r ?? "not_found");
      setLoading(false);
    }, 400);
  }

  return (
    <div className="space-y-6">
      {/* Campo de busca */}
      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Search className="w-5 h-5 text-amber-500" />
          Digite sua dúvida
        </h2>
        <div className="flex gap-3">
          <input
            type="text"
            value={duvida}
            onChange={(e) => setDuvida(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscar()}
            placeholder="Ex: Como calcular log₂(8)?"
            className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600
                       bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100
                       focus:outline-none focus:border-amber-400 transition-colors"
          />
          <button
            onClick={() => buscar()}
            disabled={loading || !duvida.trim()}
            className="btn-primary disabled:opacity-40"
          >
            {loading ? "Buscando..." : "Buscar"}
          </button>
        </div>

        {/* Sugestões */}
        <div className="mt-4">
          <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wide">
            Experimente perguntar:
          </p>
          <div className="flex flex-wrap gap-2">
            {exemplos.map((ex) => (
              <button
                key={ex}
                onClick={() => buscar(ex)}
                className="text-xs px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/40
                           text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/50
                           transition-colors font-medium"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resultado */}
      {resposta === "not_found" && (
        <div className="card p-6 border-l-4 border-amber-400">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">
                Dúvida não encontrada
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Essa dúvida ainda não está cadastrada na Central de Dúvidas. Consulte os módulos
                correspondentes ou tente reformular a pergunta com palavras-chave como:
                "definição", "propriedade", "equação", "inequação", "mudança de base", etc.
              </p>
            </div>
          </div>
        </div>
      )}

      {resposta && resposta !== "not_found" && (
        <div className="space-y-4">
          {/* Título */}
          <div className="bg-amber-500 rounded-2xl p-5 text-white">
            <h3 className="text-xl font-bold">{resposta.titulo}</h3>
          </div>

          {/* Explicação */}
          <div className="card p-6">
            <h4 className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100 mb-3">
              <BookOpen className="w-4 h-4 text-blue-500" />
              Explicação
            </h4>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {resposta.explicacao}
            </p>
          </div>

          {/* Exemplo */}
          <div className="example-box">
            <h4 className="flex items-center gap-2 font-bold text-blue-700 dark:text-blue-300 mb-3">
              <PenLine className="w-4 h-4" />
              Exemplo Resolvido
            </h4>
            <pre className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-mono">
              {resposta.exemplo}
            </pre>
          </div>

          {/* Dica */}
          <div className="tip-box">
            <h4 className="flex items-center gap-2 font-bold text-green-700 dark:text-green-300 mb-2">
              <Lightbulb className="w-4 h-4" />
              Dica do Cebolitos
            </h4>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              {resposta.dica}
            </p>
          </div>

          {/* Exercício */}
          <div className="card p-6 border-2 border-purple-200 dark:border-purple-800">
            <h4 className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-300 mb-3">
              <CheckCircle className="w-4 h-4" />
              Exercício Relacionado
            </h4>
            <p className="font-medium text-slate-800 dark:text-slate-100 mb-4">
              {resposta.exercicio}
            </p>
            <details className="group">
              <summary className="cursor-pointer text-sm text-purple-600 dark:text-purple-400 font-semibold list-none flex items-center gap-1">
                <span className="group-open:hidden">▶ Ver resposta</span>
                <span className="hidden group-open:inline">▼ Ocultar resposta</span>
              </summary>
              <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                {resposta.respostaExercicio}
              </div>
            </details>
          </div>
        </div>
      )}
    </div>
  );
}
