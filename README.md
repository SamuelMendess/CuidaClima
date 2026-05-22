# 🌍 CuidaClima

> **Dashboard de conscientização climática e monitoramento de consumo energético residencial.**  
> Projeto de Extensão Universitária — ADS · ODS 13 (Ação Climática) · Universidade Cruzeiro do Sul Virtual

![ODS 13](https://img.shields.io/badge/ODS-13_Ação_Climática-3F7E44?style=flat-square)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hospedagem-GitHub_Pages-181717?style=flat-square&logo=github)
![Custo](https://img.shields.io/badge/Custo-R$_0,00-success?style=flat-square)

---

## 📊 Visão Geral do Projeto

```
┌──────────────────────────────────────────────────────────────┐
│                        CUIDACLIMA                            │
│         Tecnologia a Serviço do Clima e da Comunidade        │
└──────────────────────────────────────────────────────────────┘

                     🏠 INÍCIO (home.jsx)
                            │
     ┌──────────┬───────────┼────────────┬──────────┬──────────┐
     ▼          ▼           ▼            ▼          ▼          ▼
 ⚡ MEU     🌍 CALCULA-  🚨 ALERTAS   💡 DICAS  📄 RELA-
 CONSUMO    DORA                               TÓRIO

┌──────────────────────────────────────────────────────────────┐
│                      FUNCIONALIDADES                         │
├──────────────────────────────────────────────────────────────┤
│ ✅ Registro de Consumo Mensal (kWh + R$)                     │
│ ✅ Gráfico de Evolução (Recharts)                            │
│ ✅ Meta de Redução com Barra de Progresso                    │
│ ✅ Simulador de Economia Anual em R$                         │
│ ✅ Calculadora de 12 Aparelhos (dados ANEEL)                 │
│ ✅ Cálculo de Pegada de Carbono (kg CO₂)                     │
│ ✅ Nível de Consciência Climática (5 níveis)                 │
│ ✅ Painel de Alertas Climáticos (Global + Brasil)            │
│ ✅ Termômetro do Acordo de Paris                             │
│ ✅ Linha do Tempo Climática 2030 → 2100                      │
│ ✅ 17 Dicas Sustentáveis Filtráveis por Categoria            │
│ ✅ Relatório Completo para Impressão                         │
│ ✅ Persistência de Dados (localStorage)                      │
│ ✅ 100% Estático — Sem Backend, Sem Servidor                 │
│ ✅ Design Responsivo (Mobile / Tablet / Desktop)             │
│ ✅ Custo Zero (GitHub Pages)                                 │
└──────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Estrutura de Arquivos

```
cuidaclima/
│
├── index.html              ← Entrada do app (CDNs + config Tailwind)
├── app.jsx                 ← Root + roteamento por hash
├── favicon.svg             ← Ícone do site
├── .nojekyll               ← Necessário para GitHub Pages com JSX
│
├── lib/
│   ├── data.jsx            ← Constantes (aparelhos ANEEL, dicas, alertas)
│   └── ui.jsx              ← Componentes base (Card, Badge, Button, Toast...)
│
├── components/
│   └── navbar.jsx          ← Navbar fixa + drawer mobile
│
└── pages/
    ├── home.jsx            ← Resumo geral + alerta climático em destaque
    ├── consumo.jsx         ← Registros mensais + gráfico + meta
    ├── calculadora.jsx     ← Aparelhos + pegada de carbono + nível
    ├── alertas.jsx         ← Alertas globais + Brasil + timeline
    ├── dicas.jsx           ← 17 dicas filtráveis com toggle
    └── relatorio.jsx       ← Perfil completo + botão imprimir
```

**Total: 14 arquivos | Sem dependências instaladas | Zero build step**

---

## 🎯 O Que Foi Implementado

### ✅ Página 1 — Início (Home)

- Hero com chamada de impacto e botão CTA
- 4 cards de resumo: Consumo Atual · Pegada de CO₂ · Economia Potencial · Seu Nível
- Alerta climático em destaque com barra de progresso (1.2°C de 1.5°C)
- Seção "Como funciona" em 3 passos visuais

### ✅ Página 2 — Meu Consumo

- Formulário de registro mensal (Mês / kWh / R$)
- Tabela de histórico com opção de deletar registros
- Gráfico de linha duplo: kWh (verde) e R$ (azul) — Recharts
- Meta de redução com slider (5% a 50%)
- Simulador de economia anual em R$

### ✅ Página 3 — Calculadora

- 12 aparelhos domésticos com potência ANEEL/PROCEL pré-definida
- Input de horas de uso por dia por aparelho
- Cálculo em tempo real: kWh/mês · custo R$ · kg CO₂ · árvores equivalentes
- Gráfico de barras: top 5 aparelhos que mais consomem
- Nível de Consciência Climática com 5 faixas coloridas

### ✅ Página 4 — Alertas Climáticos

- Termômetro visual do Acordo de Paris (meta 1.5°C)
- 6 cards de alertas por urgência: 🔴 Crítico · 🟠 Alto · 🟡 Moderado · 🔵 Informativo
- Alerta personalizado dinâmico baseado no perfil do usuário
- Linha do tempo climática: 2030 → 2040 → 2050 → 2080 → 2100

### ✅ Página 5 — Dicas

- 17 dicas práticas organizadas em 5 categorias
- Filtros por categoria: Energia · Água · Resíduos · Transporte · Consumo
- Toggle "✅ Já faço isso" com persistência no localStorage
- Cards "Sabia que?" com dados reais (PROCEL, ANEEL, EPE)
- Contador de progresso: "Você aplica X de 17 dicas!"

### ✅ Página 6 — Relatório

- Campo de nome do usuário (personalização)
- Resumo completo: consumo médio · pegada · nível · dicas aplicadas · meta · economia
- Mini gráfico de histórico de consumo
- Recomendações personalizadas por nível
- Mensagem de impacto com equivalências (árvores, km de carro)
- Botão imprimir com CSS @media print otimizado

---

## 🎨 Design

| Elemento       | Descrição                                              |
|----------------|--------------------------------------------------------|
| **Cores**      | Verde escuro #1a4731 · Verde médio #16a34a · Âmbar #f59e0b · Vermelho #dc2626 |
| **Fundo**      | #f0fdf4 (verde bem clarinho)                           |
| **Cards**      | Fundo branco · borda #dcfce7 · sombra shadow-md        |
| **Tipografia** | Tailwind padrão — bold nos títulos, gray-700 no corpo  |
| **Ícones**     | Remix Icon (SVG via CDN)                               |
| **Gráficos**   | Recharts — linha, área, barra horizontal               |
| **Animações**  | Hover com scale e transition suave (0.3s)              |
| **Alertas**    | Badge colorido por nível de urgência                   |

---

## 🛠️ Stack Técnica

| Tecnologia        | Versão  | Função                          |
|-------------------|---------|---------------------------------|
| React             | 18 UMD  | Interface e componentes         |
| Babel Standalone  | 7       | Transpila JSX no navegador      |
| Tailwind CSS      | 3.4 CDN | Estilização utility-first       |
| Recharts          | CDN     | Gráficos de linha, área e barra |
| Remix Icon        | CDN     | Ícones SVG                      |
| localStorage      | Nativo  | Persistência de dados           |
| GitHub Pages      | —       | Hospedagem gratuita             |

> ✅ **Sem `npm install`. Sem build.** O Babel transpila o JSX direto no navegador via CDN.

---

## 🚀 Como Publicar no GitHub Pages

### Opção 1 — Via Terminal (recomendado)

```bash
# 1. Inicie o repositório local
git init
git add .
git commit -m "CuidaClima — versão inicial"
git branch -M main

# 2. Conecte ao GitHub
git remote add origin https://github.com/SEU_USUARIO/cuidaclima.git
git push -u origin main
```

```
# 3. No GitHub:
Settings → Pages → Source: Deploy from branch → Branch: main / (root) → Save

# 4. Aguarde ~2 minutos. Site disponível em:
https://SEU_USUARIO.github.io/cuidaclima/
```

### Opção 2 — Drag & Drop (sem terminal)

1. Crie o repositório no GitHub (público)
2. Clique em **Add file → Upload files**
3. Arraste **todos** os arquivos e pastas do projeto
4. Clique em **Commit changes**
5. Ative o GitHub Pages: `Settings → Pages → main → Save`

---

## 💾 Dados Persistidos (localStorage)

| Chave                   | Conteúdo                              |
|-------------------------|---------------------------------------|
| `cuidaclima_consumo`    | Array de registros mensais (kWh + R$) |
| `cuidaclima_meta`       | % de redução desejada                 |
| `cuidaclima_aparelhos`  | Estado e horas de uso de cada aparelho|
| `cuidaclima_dicas`      | IDs das dicas marcadas como aplicadas |
| `cuidaclima_nome`       | Nome do usuário (relatório)           |

> Para resetar: `F12 → Application → Local Storage → Clear All`

---

## 📊 Fontes dos Dados

| Dado                     | Fonte                     |
|--------------------------|---------------------------|
| Tarifa média residencial | R$ 0,75/kWh — ANEEL 2024  |
| Fator de emissão elétrica| 0,0817 kg CO₂/kWh — ONS   |
| Média residencial Brasil | 165 kWh/mês — ANEEL       |
| Potências dos aparelhos  | ANEEL / PROCEL            |
| Dados climáticos         | IPCC · INPE · ANA · EPE   |
| Temperatura global atual | 1.2°C acima pré-industrial — IPCC AR6 |

---

## 🌱 Impacto para o Projeto de Extensão

### ODS 13 — Ação Contra a Mudança Global do Clima

✅ **Ferramenta gratuita e acessível** — qualquer pessoa pode usar sem cadastro  
✅ **Educação climática real** — dados do IPCC e INPE traduzidos para o cotidiano  
✅ **Redução mensurável** — o usuário vê em R$ e kg CO₂ o impacto das suas escolhas  
✅ **Alcance comunitário** — pode ser compartilhado com qualquer vizinho/conhecido  
✅ **Relatório imprimível** — evidência concreta da prestação de serviço extensionista

### Presencialidade (requisito do MEC)

✅ **Diagnóstico** — questionário aplicado presencialmente na comunidade  
✅ **Intervenção** — apresentação do site na casa de cada família atendida  
✅ **Registros fotográficos** — aluno + comunidade utilizando a ferramenta juntos  
✅ **Geolocalização** — cadastrada na plataforma da universidade  

---

## 📈 Métricas de Sucesso

| Métrica               | Status              |
|-----------------------|---------------------|
| Páginas implementadas | 6 ✅                |
| Funcionalidades core  | 16 ✅               |
| Performance           | A+ (sem build) ✅   |
| Mobile ready          | SIM ✅              |
| Sem backend           | SIM ✅              |
| Custo de hospedagem   | R$ 0,00 ✅          |
| Dados com fonte oficial| SIM ✅             |
| Impressão (relatório) | SIM ✅              |

---

## 🔄 Próximas Fases (Futuro)

- [ ] PWA — instalar como app no celular (offline-first)
- [ ] Comparativo com a média nacional (benchmark ANEEL)
- [ ] Exportar relatório como PDF direto (html2pdf.js)
- [ ] Integração com API de tarifa regional (ANEEL aberta)
- [ ] Modo escuro
- [ ] Tradução para inglês / espanhol
- [ ] Versão com backend (Supabase) para sincronizar entre dispositivos

---

## 📋 Checklist Final Antes de Publicar

- [ ] Todos os links de navegação funcionam
- [ ] Gráficos renderizam corretamente
- [ ] localStorage salva e carrega os dados
- [ ] Relatório imprime sem navbar (CSS @media print)
- [ ] Responsividade OK (mobile / tablet / desktop)
- [ ] Sem erros no console (F12)
- [ ] Arquivo `.nojekyll` presente na raiz
- [ ] README.md atualizado
- [ ] Git com commits limpos e mensagens descritivas

---

## 🎓 Aprendizados do Projeto

1. **Desenvolvimento sem framework pesado** — React via CDN + Babel sem build step
2. **Persistência client-side** — localStorage como banco de dados leve
3. **Visualização de dados** — Recharts para comunicar impacto ambiental
4. **Design orientado ao usuário** — interface simples para público não técnico
5. **Responsabilidade social** — tecnologia aplicada a um problema real da comunidade
6. **ODS na prática** — como traduzir uma meta global para uma ação local

---

## 🏆 Resultado Final

Um **site completo, funcional e de impacto real** que:

🌱 Educa a comunidade sobre mudanças climáticas  
⚡ Ajuda famílias a monitorar e reduzir o consumo de energia  
💰 Mostra em R$ quanto cada pessoa pode economizar  
🌍 Conecta ações domésticas ao ODS 13 da Agenda 2030  
📄 Gera relatório imprimível como evidência da ação extensionista  
💚 Custou R$ 0,00 e pode ser acessado por qualquer pessoa com internet  

---

## 📚 Documentação Complementar

| Arquivo                  | Conteúdo                                  |
|--------------------------|-------------------------------------------|
| `lib/data.jsx`           | Todos os dados estáticos comentados       |
| `lib/ui.jsx`             | Componentes base reutilizáveis            |
| `pages/*.jsx`            | Cada página documentada com comentários   |

---

**Criado com 💚 para o planeta e para a comunidade**  
**Aluno:** Samuel Mendes  
**Curso:** Análise e Desenvolvimento de Software  
**Disciplina:** Extensão I — Eixo: Meio Ambiente e Saúde  
**Instituição:** Universidade Cruzeiro do Sul Virtual  
**ODS:** 13 — Ação Contra a Mudança Global do Clima  
**Ano:** 2025
