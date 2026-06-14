"use client";

import { useState, useEffect, useRef } from "react";
import { Trophy, Clock, CheckCircle, XCircle, RotateCcw, ChevronRight } from "lucide-react";
import { Simulado } from "@/data/simulados";
import ProgressBar from "./ProgressBar";

export default function SimuladoClient({ simulado }: { simulado: Simulado }) {
  const [iniciado, setIniciado] = useState(false);
  const [atual, setAtual] = useState(0);
  const [respostas, setRespostas] = useState<(number | null)[]>(
    Array(simulado.questoes.length).fill(null)
  );
  const [confirmados, setConfirmados] = useState<boolean[]>(
    Array(simulado.questoes.length).fill(false)
  );
  const [selecionado, setSelecionado] = useState<number | null>(null);
  const [finalizado, setFinalizado] = useState(false);
  const [tempo, setTempo] = useState(simulado.duracao);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (iniciado && !finalizado) {
      timerRef.current = setInterval(() => {
        setTempo((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            setFinalizado(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [iniciado, finalizado]);

  function formatarTempo(s: number) {
    const m = Math.floor(s / 60);
    const ss = s % 60;
    return `${m}:${ss.toString().padStart(2, "0")}`;
  }

  function confirmar() {
    if (selecionado === null) return;
    const novasRespostas = [...respostas];
    novasRespostas[atual] = selecionado;
    const novosConfirmados = [...confirmados];
    novosConfirmados[atual] = true;
    setRespostas(novasRespostas);
    setConfirmados(novosConfirmados);
  }

  function proximo() {
    if (atual + 1 >= simulado.questoes.length) {
      clearInterval(timerRef.current!);
      setFinalizado(true);
    } else {
      setAtual(atual + 1);
      setSelecionado(respostas[atual + 1]);
    }
  }

  function reiniciar() {
    setIniciado(false);
    setAtual(0);
    setRespostas(Array(simulado.questoes.length).fill(null));
    setConfirmados(Array(simulado.questoes.length).fill(false));
    setSelecionado(null);
    setFinalizado(false);
    setTempo(simulado.duracao);
  }

  // Tela inicial
  if (!iniciado) {
    return (
      <div className="card p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">{simulado.titulo}</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">{simulado.descricao}</p>
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <p className="text-3xl font-black text-amber-500">{simulado.questoes.length}</p>
            <p className="text-sm text-slate-500">questões</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-black text-blue-500">{Math.floor(simulado.duracao / 60)} min</p>
            <p className="text-sm text-slate-500">de tempo</p>
          </div>
        </div>
        <button onClick={() => setIniciado(true)} className="btn-primary text-lg px-10">
          Iniciar Simulado
        </button>
      </div>
    );
  }

  // Tela de resultado
  if (finalizado) {
    const acertos = respostas.filter((r, i) => r === simulado.questoes[i].resposta).length;
    const pct = Math.round((acertos / simulado.questoes.length) * 100);
    return (
      <div className="space-y-6">
        <div className="card p-8 text-center">
          <Trophy className={`w-16 h-16 mx-auto mb-4 ${pct >= 70 ? "text-amber-500" : "text-slate-400"}`} />
          <h2 className="text-2xl font-bold mb-2">Resultado do Simulado</h2>
          <p className="text-5xl font-black text-amber-500 my-4">{acertos}/{simulado.questoes.length}</p>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
            {pct}% de aproveitamento.
            {pct >= 90 && " Excelente! Você está pronto para o ENEM! 🎉"}
            {pct >= 70 && pct < 90 && " Muito bem! Continue praticando! 💪"}
            {pct < 70 && " Revise os módulos e tente de novo! 📚"}
          </p>
          <button onClick={reiniciar} className="btn-primary flex items-center gap-2 mx-auto">
            <RotateCcw className="w-4 h-4" />
            Tentar Novamente
          </button>
        </div>

        {/* Gabarito comentado */}
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Gabarito Comentado</h3>
        {simulado.questoes.map((q, i) => {
          const acertou = respostas[i] === q.resposta;
          return (
            <div key={q.id} className={`card p-5 border-l-4 ${acertou ? "border-green-500" : "border-red-500"}`}>
              <div className="flex items-center gap-2 mb-2">
                {acertou ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
                <span className="font-bold text-sm">Questão {q.numero}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">{q.enunciado}</p>
              <p className="text-xs text-slate-500 mb-1">
                Sua resposta: <strong className={acertou ? "text-green-600" : "text-red-600"}>
                  {respostas[i] !== null ? q.opcoes[respostas[i]!] : "Não respondida"}
                </strong>
              </p>
              <p className="text-xs text-slate-500 mb-3">
                Resposta correta: <strong className="text-green-600">{q.opcoes[q.resposta]}</strong>
              </p>
              <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-3 text-xs text-slate-700 dark:text-slate-300">
                {q.explicacao}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Simulado em andamento
  const questao = simulado.questoes[atual];
  const confirmadoAtual = confirmados[atual];

  return (
    <div className="space-y-5">
      {/* Header com timer */}
      <div className="card p-4 flex items-center justify-between">
        <ProgressBar current={atual} total={simulado.questoes.length} label={`Questão ${atual + 1}/${simulado.questoes.length}`} />
        <div className={`flex items-center gap-2 ml-6 font-mono font-bold text-lg flex-shrink-0 ${tempo < 60 ? "text-red-500" : "text-slate-700 dark:text-slate-200"}`}>
          <Clock className="w-5 h-5" />
          {formatarTempo(tempo)}
        </div>
      </div>

      {/* Questão */}
      <div className="card p-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
          Questão {questao.numero}
        </p>
        <p className="text-base font-medium text-slate-800 dark:text-slate-100 mb-6 leading-relaxed">
          {questao.enunciado}
        </p>

        <div className="space-y-3 mb-5">
          {questao.opcoes.map((op, i) => {
            let cls = "w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ";
            if (!confirmadoAtual) {
              cls += selecionado === i
                ? "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300"
                : "border-slate-200 dark:border-slate-600 hover:border-amber-300 text-slate-700 dark:text-slate-200";
            } else {
              if (i === questao.resposta) cls += "border-green-500 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300";
              else if (i === respostas[atual] && i !== questao.resposta) cls += "border-red-400 bg-red-50 dark:bg-red-950/30 text-red-600 opacity-80";
              else cls += "border-slate-200 dark:border-slate-700 text-slate-400 opacity-50";
            }
            return (
              <button key={i} className={cls} onClick={() => !confirmadoAtual && setSelecionado(i)}>
                <span className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {op}
                </span>
              </button>
            );
          })}
        </div>

        {confirmadoAtual && (
          <div className={`rounded-xl p-4 mb-5 border-l-4 text-sm ${respostas[atual] === questao.resposta ? "bg-green-50 dark:bg-green-950/30 border-green-500" : "bg-red-50 dark:bg-red-950/30 border-red-500"}`}>
            <p className="font-bold mb-1">{respostas[atual] === questao.resposta ? "✅ Correto!" : "❌ Incorreto"}</p>
            <p className="text-slate-700 dark:text-slate-300">{questao.explicacao}</p>
          </div>
        )}

        <div className="flex gap-3">
          {!confirmadoAtual && (
            <button onClick={confirmar} disabled={selecionado === null} className="btn-primary disabled:opacity-40">
              Confirmar
            </button>
          )}
          {confirmadoAtual && (
            <button onClick={proximo} className="btn-primary flex items-center gap-2">
              {atual + 1 >= simulado.questoes.length ? "Ver Resultado" : "Próxima"}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
