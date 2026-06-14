# 🧅 CEBOLITOS MATEMÁTICO IA

> **Plataforma educacional completa de Logaritmos para o 2º Ano do Ensino Médio**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

---

## 📚 Sobre o Projeto

O **Cebolitos Matemático IA** é uma plataforma educacional focada no ensino de **Logaritmos**, com:

- ✅ 5 módulos completos (Introdução, Propriedades, Equações, Inequações, Aplicações)
- ✅ Exercícios interativos com correção automática e explicações
- ✅ 3 simulados completos (ENEM, Vestibular, Avaliação Escolar) com cronômetro
- ✅ Central de Dúvidas com busca por palavras-chave
- ✅ Página de Fórmulas para consulta rápida
- ✅ Dark Mode
- ✅ Design totalmente responsivo
- ✅ Funciona 100% localmente — sem APIs externas

---

## 🚀 Como Executar Localmente

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passo a Passo

```bash
# 1. Entre na pasta do projeto
cd cebolitos-matematico-ia

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev

# 4. Abra no navegador
# http://localhost:3000
```

---

## 🏗️ Estrutura do Projeto

```
cebolitos-matematico-ia/
├── app/
│   ├── page.tsx                  # Página inicial
│   ├── layout.tsx                # Layout raiz (Header + Footer)
│   ├── globals.css               # Estilos globais + Tailwind
│   ├── introducao/page.tsx       # Módulo 1 – Introdução
│   ├── propriedades/page.tsx     # Módulo 2 – Propriedades
│   ├── equacoes/page.tsx         # Módulo 3 – Equações
│   ├── inequacoes/page.tsx       # Módulo 4 – Inequações
│   ├── aplicacoes/page.tsx       # Módulo 5 – Aplicações
│   ├── formulas/page.tsx         # Página de Fórmulas
│   ├── duvidas/page.tsx          # Central de Dúvidas
│   ├── simulados/
│   │   ├── page.tsx              # Lista de simulados
│   │   └── [id]/page.tsx         # Simulado individual
│   └── sobre/page.tsx            # Sobre o projeto
├── components/
│   ├── Header.tsx                # Cabeçalho com navegação
│   ├── Footer.tsx                # Rodapé
│   ├── ThemeProvider.tsx         # Gerenciador de Dark Mode
│   ├── CardConteudo.tsx          # Card de módulo/recurso
│   ├── Quiz.tsx                  # Componente de exercícios
│   ├── ProgressBar.tsx           # Barra de progresso
│   ├── CentralDuvidas.tsx        # Central de Dúvidas interativa
│   └── SimuladoClient.tsx        # Simulado com cronômetro
├── data/
│   ├── duvidas.ts                # Base de dados da Central de Dúvidas
│   ├── exercicios.ts             # Base de dados de exercícios
│   └── simulados.ts              # Base de dados de simulados
├── public/                       # Assets estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── postcss.config.js
```

---

## ☁️ Deploy na Vercel

### Opção 1: Via GitHub (Recomendado)

1. Crie um repositório no [GitHub](https://github.com)
2. Envie o código:
   ```bash
   git init
   git add .
   git commit -m "feat: Cebolitos Matemático IA"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/cebolitos-matematico-ia.git
   git push -u origin main
   ```
3. Acesse [vercel.com](https://vercel.com) → **New Project**
4. Importe o repositório do GitHub
5. Clique em **Deploy** — pronto! ✅

### Opção 2: Via CLI da Vercel

```bash
# Instale a CLI da Vercel
npm install -g vercel

# Na pasta do projeto, execute:
vercel

# Siga as instruções no terminal
```

### Verificar Build antes do Deploy

```bash
npm run build
npm run start
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| Next.js | 15 | Framework React com App Router |
| TypeScript | 5 | Tipagem estática |
| Tailwind CSS | 3 | Estilização utilitária |
| Lucide React | 0.383 | Ícones |
| React | 18 | Biblioteca de UI |

---

## 📖 Conteúdo Pedagógico

### Módulos

| Módulo | Conteúdo | Exercícios |
|---|---|---|
| 1 – Introdução | Definição, relação com potências, condições de existência | Fácil |
| 2 – Propriedades | Produto, quociente, potência, mudança de base | Médio |
| 3 – Equações | Resolução direta, mesma base, usando propriedades | Difícil |
| 4 – Inequações | Base > 1, base entre 0 e 1, inversão | ENEM |
| 5 – Aplicações | Richter, pH, juros, crescimento, computação | — |

### Simulados

| Simulado | Questões | Tempo |
|---|---|---|
| Estilo ENEM | 10 | 20 min |
| Vestibular | 8 | 16 min |
| Avaliação Escolar | 6 | 10 min |

---

## 📝 Licença

Este projeto é de uso educacional livre. Sinta-se à vontade para usar, modificar e distribuir.

---

**Feito com ❤️ para os estudantes brasileiros**
