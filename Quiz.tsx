"use client";

import { useState } from "react";
import { CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy } from "lucide-react";
import { Exercicio } from "@/data/exercicios";
import ProgressBar from "./ProgressBar";

interface QuizProps {
  exercicios: Exercicio[];
  titulo: string;
}

export default function Quiz({ exercicios, titulo }: QuizProps) {
  const [atual, setAtual] = useState(0);
  const [selecionado, setSelecionado] = useState<number | null>(null);
  const [confirmado, setConfirmado] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [historico, setHistorico] = useState<boolean[]>([]);

  const questao = exercicios[atual];
  const total = exercicios.length;

  function selecionar(i: number) {
    if (!confirmado) setSelecionado(i);
  }

  function confirmar() {
    if (selecionado === null) return;
    const correto = selecionado === questao.resposta;
    if (correto) setAcertos((a) => a + 1);
    setHistorico((h) => [...h, correto]);
    setConfirmado(true);
  }

  function proximo() {
    if (atual + 1 >= total) {
      setFinalizado(true);
    } else {
      setAtual((a) => a + 1);
      setSelecionado(null);
      setConfirmado(false);
    }
  }

  function reiniciar() {
    setAtual(0);
    setSelecionado(null);
    setConfirmado(false);
    setAcertos(0);
    setFinalizado(false);
    setHistorico([]);
  }

  if (finalizado) {
    const pct = Math.round((acertos / total) * 100);
    return (
      <div className="card p-8 text-center">
        <Trophy className={`w-16 h-16 mx-auto mb-4 ${pct >= 70 ? "text-amber-500" : "text-slate-400"}`} />
        <h3 className="text-2xl font-bold mb-2">{titulo} – Resultado</h3>
        <p className="text-5xl font-black text-amber-500 my-4">{acertos}/{total}</p>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
          Você acertou {pct}% das questões.
          {pct >= 90 && " Excelente! Você dominou o conteúdo! 🎉"}
          {pct >= 70 && pct < 90 && " Muito bem! Continue praticando! 💪"}
          {pct >= 50 && pct < 70 && " Bom começo! Revise os módulos e tente de novo. 📚"}
          {pct < 50 && " Não desanime! Revise o conteúdo e tente novamente. 🎯"}
        </p>
        {/* Histórico */}
        <div className="flex justify-center gap-2 flex-wrap mb-6">
          {historico.map((acertou, i) =>
            acertou ? (
              <CheckCircle key={i} className="w-6 h-6 text-green-500" />
            ) : (
              <XCircle key={i} className="w-6 h-6 text-red-500" />
            )
          )}
        </div>
        <button onClick={reiniciar} className="btn-primary flex items-center gap-2 mx-auto">
          <RotateCcw className="w-4 h-4" />
          Tentar Novamente
        </button>
      </div>
    );
  }

  return (
    <div className="card p-6">
      {/* Progresso */}
      <div className="mb-6">
        <ProgressBar current={atual} total={total} label={`Questão ${atual + 1} de ${total}`} />
      </div>

      {/* Badge do tipo */}
      <div className="flex gap-2 mb-4">
        <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
          {questao.tipo === "multipla_escolha" ? "Múltipla Escolha" : "Verdadeiro ou Falso"}
        </span>
      </div>

      {/* Pergunta */}
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 leading-relaxed">
        {questao.pergunta}
      </h3>

      {/* Opções */}
      <div className="space-y-3 mb-6">
        {questao.opcoes.map((opcao, i) => {
          let classe =
            "w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all duration-150 ";
          if (!confirmado) {
            classe +=
              selecionado === i
                ? "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300"
                : "border-slate-200 dark:border-slate-600 hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 text-slate-700 dark:text-slate-200";
          } else {
            if (i === questao.resposta) {
              classe +=
                "border-green-500 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300";
            } else if (i === selecionado && selecionado !== questao.resposta) {
              classe +=
                "border-red-400 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300";
            } else {
              classe +=
                "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 opacity-60";
            }
          }
          return (
            <button key={i} className={classe} onClick={() => selecionar(i)}>
              <span className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                {opcao}
                {confirmado && i === questao.resposta && (
                  <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                )}
                {confirmado && i === selecionado && i !== questao.resposta && (
                  <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explicação */}
      {confirmado && (
        <div
          className={`rounded-xl p-4 mb-6 border-l-4 ${
            selecionado === questao.resposta
              ? "bg-green-50 dark:bg-green-950/30 border-green-500"
              : "bg-red-50 dark:bg-red-950/30 border-red-500"
          }`}
        >
          <p className="font-semibold mb-1">
            {selecionado === questao.resposta ? "✅ Correto!" : "❌ Incorreto"}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300">{questao.explicacao}</p>
        </div>
      )}

      {/* Botões */}
      <div className="flex gap-3">
        {!confirmado && (
          <button
            onClick={confirmar}
            disabled={selecionado === null}
            className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Confirmar
          </button>
        )}
        {confirmado && (
          <button onClick={proximo} className="btn-primary flex items-center gap-2">
            {atual + 1 >= total ? "Ver Resultado" : "Próxima"}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
