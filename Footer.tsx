import Link from "next/link";
import { BookOpen, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-black text-amber-400 text-sm block leading-none">CEBOLITOS</span>
                <span className="font-bold text-slate-300 text-xs leading-none">MATEMÁTICO IA</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Plataforma educacional dedicada ao ensino de Logaritmos para o
              2º ano do Ensino Médio.
            </p>
          </div>

          {/* Módulos */}
          <div>
            <h3 className="font-semibold text-white mb-4">Módulos</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/introducao", label: "Introdução aos Logaritmos" },
                { href: "/propriedades", label: "Propriedades dos Logaritmos" },
                { href: "/equacoes", label: "Equações Logarítmicas" },
                { href: "/inequacoes", label: "Inequações Logarítmicas" },
                { href: "/aplicacoes", label: "Aplicações" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="font-semibold text-white mb-4">Recursos</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/formulas", label: "Página de Fórmulas" },
                { href: "/simulados", label: "Simulados" },
                { href: "/duvidas", label: "Central de Dúvidas" },
                { href: "/sobre", label: "Sobre o Projeto" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2024 Cebolitos Matemático IA. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Feito com <Heart className="w-3 h-3 text-red-500 fill-red-500" /> para os estudantes brasileiros
          </p>
        </div>
      </div>
    </footer>
  );
}
