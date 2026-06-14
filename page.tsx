import Link from "next/link";
import { ArrowRight, BookOpen, AlertTriangle, Lightbulb, CheckCircle } from "lucide-react";
import { exercicios } from "@/data/exercicios";
import Quiz from "@/components/Quiz";

export const metadata = {
  title: "Módulo 1 – Introdução aos Logaritmos | Cebolitos Matemático IA",
  description: "Aprenda o que é logaritmo, sua relação com potências e as condições de existência.",
};

export default function IntroducaoPage() {
  const exerciciosFaceis = exercicios.filter((e) => e.nivel === "facil");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-sm font-semibold px-3 py-1 rounded-full mb-3">
          Módulo 1
        </span>
        <h1 className="text-4xl font-black text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-3">
          <BookOpen className="w-9 h-9 text-amber-500" />
          Introdução aos Logaritmos
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          Vamos entender isso juntos — do zero, sem pressa.
        </p>
      </div>

      {/* Seção 1 – Conversa inicial */}
      <section className="card p-7 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          1. Por onde começar?
        </h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          À primeira vista, logaritmos podem parecer difíceis. Mas eles são apenas uma maneira diferente
          de fazer perguntas sobre potências. E você já conhece potências, certo?
        </p>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Observe o que acontece quando trabalhamos com potências:
        </p>
        <div className="formula-box">
          2¹ = 2 &nbsp;&nbsp;|&nbsp;&nbsp; 2² = 4 &nbsp;&nbsp;|&nbsp;&nbsp; 2³ = 8 &nbsp;&nbsp;|&nbsp;&nbsp; 2⁴ = 16
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          Agora imagine que alguém te pergunta: <strong>"A qual expoente devo elevar 2 para obter 8?"</strong>{" "}
          A resposta é 3, porque 2³ = 8. Essa pergunta — e sua resposta — é exatamente o que um
          logaritmo expressa!
        </p>
      </section>

      {/* Seção 2 – Ideia principal */}
      <section className="card p-7 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          2. A Ideia Principal
        </h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Pense da seguinte maneira: logaritmo e potência são operações inversas, assim como
          multiplicação e divisão são inversas.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 text-center">
            <p className="font-bold text-blue-700 dark:text-blue-300 mb-2">Forma Exponencial</p>
            <p className="text-2xl font-mono font-black text-blue-600 dark:text-blue-400">2³ = 8</p>
            <p className="text-sm text-slate-500 mt-2">2 elevado a 3 é igual a 8</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-700 rounded-xl p-4 text-center">
            <p className="font-bold text-amber-700 dark:text-amber-300 mb-2">Forma Logarítmica</p>
            <p className="text-2xl font-mono font-black text-amber-600 dark:text-amber-400">log₂(8) = 3</p>
            <p className="text-sm text-slate-500 mt-2">O log de 8 na base 2 é 3</p>
          </div>
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          Perceba que as duas expressões contêm exatamente a mesma informação, apenas escritas de
          formas diferentes. Isso é fundamental: <strong>toda expressão logarítmica pode ser reescrita
          como uma potência, e vice-versa.</strong>
        </p>
      </section>

      {/* Seção 3 – Definição formal */}
      <section className="card p-7 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          3. Definição Formal
        </h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Não precisa decorar; vamos compreender o que cada parte significa:
        </p>
        <div className="formula-box text-xl">
          log<sub>b</sub>(N) = x &nbsp;⟺&nbsp; b<sup>x</sup> = N
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 text-center">
            <p className="text-3xl font-black text-amber-500 mb-2">b</p>
            <p className="font-bold text-slate-700 dark:text-slate-200">Base</p>
            <p className="text-xs text-slate-500 mt-1">O número que está sendo elevado a uma potência</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 text-center">
            <p className="text-3xl font-black text-blue-500 mb-2">N</p>
            <p className="font-bold text-slate-700 dark:text-slate-200">Logaritmando</p>
            <p className="text-xs text-slate-500 mt-1">O resultado que queremos atingir com a potência</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 text-center">
            <p className="text-3xl font-black text-green-500 mb-2">x</p>
            <p className="font-bold text-slate-700 dark:text-slate-200">Resultado (expoente)</p>
            <p className="text-xs text-slate-500 mt-1">O expoente que transforma b em N</p>
          </div>
        </div>
      </section>

      {/* Seção 4 – Condições de existência */}
      <section className="card p-7 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          4. Condições de Existência
        </h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
          Para que log<sub>b</sub>(N) exista no conjunto dos reais, três condições devem ser
          satisfeitas. O segredo aqui é lembrar do porquê de cada condição:
        </p>
        <div className="space-y-4">
          {[
            {
              cond: "b > 0 (base positiva)",
              motivo: "Bases negativas causam problemas: (-2)^(1/2) não é real, por exemplo.",
            },
            {
              cond: "b ≠ 1 (base diferente de 1)",
              motivo: "1 elevado a qualquer expoente é sempre 1, então nunca poderíamos obter outro número.",
            },
            {
              cond: "N > 0 (logaritmando positivo)",
              motivo: "Não existe expoente real que transforme um número positivo em algo negativo ou zero.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-start bg-slate-50 dark:bg-slate-700/40 rounded-xl p-4">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100 font-mono">{item.cond}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{item.motivo}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="warning-box mt-6">
          <div className="flex gap-2 items-start">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-700 dark:text-red-300 mb-1">⚠️ Cuidado!</p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Expressões como log₁(5), log₂(-4) ou log₃(0) NÃO existem nos reais. Antes de qualquer
                cálculo, sempre verifique as condições!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 5 – Exemplos resolvidos */}
      <section className="card p-7 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
          5. Exemplos Resolvidos — Passo a Passo
        </h2>

        {[
          {
            titulo: "Exemplo 1: Calcule log₂(32)",
            passos: [
              "Pergunta: a qual expoente devo elevar 2 para obter 32?",
              "2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32 ✓",
              "Portanto: log₂(32) = 5",
            ],
          },
          {
            titulo: "Exemplo 2: Calcule log₁₀(1000)",
            passos: [
              "Pergunta: a qual expoente devo elevar 10 para obter 1000?",
              "10¹ = 10, 10² = 100, 10³ = 1000 ✓",
              "Portanto: log₁₀(1000) = 3",
            ],
          },
          {
            titulo: "Exemplo 3: Calcule log₃(1/9)",
            passos: [
              "Pergunta: a qual expoente devo elevar 3 para obter 1/9?",
              "Perceba que 1/9 = 3⁻² (expoente negativo!)",
              "Portanto: log₃(1/9) = -2",
            ],
          },
        ].map((ex, i) => (
          <div key={i} className="example-box mb-4">
            <p className="font-bold text-blue-700 dark:text-blue-300 mb-3">{ex.titulo}</p>
            <ol className="space-y-2">
              {ex.passos.map((passo, j) => (
                <li key={j} className="flex gap-3 text-slate-700 dark:text-slate-300 text-sm">
                  <span className="font-bold text-blue-500 w-5 flex-shrink-0">{j + 1}.</span>
                  {passo}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      {/* Dica */}
      <div className="tip-box mb-8">
        <div className="flex gap-2 items-start">
          <Lightbulb className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-green-700 dark:text-green-300 mb-1">💡 Dica do Cebolitos</p>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              Sempre que encontrar um logaritmo, transforme em potência: log<sub>b</sub>(N) = x
              significa b<sup>x</sup> = N. Isso fica muito mais fácil quando enxergamos a relação
              com as potências!
            </p>
          </div>
        </div>
      </div>

      {/* Quiz */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-500" />
          Exercícios — Nível Fácil
        </h2>
        <Quiz exercicios={exerciciosFaceis} titulo="Módulo 1 – Introdução" />
      </section>

      {/* Navegação */}
      <div className="flex justify-end">
        <Link href="/propriedades" className="btn-primary flex items-center gap-2">
          Próximo: Propriedades
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
