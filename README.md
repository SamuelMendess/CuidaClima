# 🌱 CuidaClima

> Dashboard de conscientização climática e monitoramento de consumo energético residencial.
> Projeto de Extensão Universitária — ADS · ODS 13 (Ação Climática) · Universidade Cruzeiro do Sul.

![ODS 13](https://img.shields.io/badge/ODS-13_A%C3%A7%C3%A3o_Clim%C3%A1tica-3F7E44?style=flat-square)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)

---

## ✨ O que faz

Site completo com **6 páginas** para o usuário entender e reduzir seu impacto ambiental em casa:

1. **Início** — visão geral, alerta climático, cards de resumo
2. **Meu Consumo** — registro mensal de kWh + R$, gráfico de evolução, meta de redução
3. **Calculadora** — 12 aparelhos (potências ANEEL), cálculo de kWh/CO₂/custo, nível de consciência
4. **Alertas** — termômetro do Acordo de Paris, 6 cards de alertas, timeline 2030→2100
5. **Dicas** — 17 ações práticas filtráveis por categoria, com toggle "já faço isso"
6. **Relatório** — perfil completo pronto para imprimir (Ctrl+P / Cmd+P)

Tudo persiste em `localStorage` — sem cadastro, sem backend.

---

## 🚀 Como publicar no GitHub Pages

### Opção 1 — Pelo painel do GitHub (mais simples)

1. Crie um repositório novo no GitHub (público) e suba os arquivos:
   ```bash
   git init
   git add .
   git commit -m "CuidaClima inicial"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/cuidaclima.git
   git push -u origin main
   ```

2. No GitHub, vá em **Settings → Pages**.
3. Em **Source**, selecione **Deploy from a branch**.
4. Em **Branch**, escolha `main` e pasta `/ (root)`. Clique em **Save**.
5. Aguarde ~1 minuto. O site ficará disponível em:
   ```
   https://SEU_USUARIO.github.io/cuidaclima/
   ```

### Opção 2 — Drag & drop (sem terminal)

1. Crie o repositório no GitHub.
2. Clique em **Add file → Upload files**.
3. Arraste **todos** os arquivos e pastas (`index.html`, `app.jsx`, `lib/`, `pages/`, `components/`, `favicon.svg`, `.nojekyll`).
4. **Commit**.
5. Ative o GitHub Pages como na Opção 1, passo 2 em diante.

> ✅ **Pronto.** Não precisa de build, não precisa de `npm install`. O Babel transpila o JSX direto no navegador via CDN.

---

## 🗂️ Estrutura

```
.
├── index.html              ← entrada, com CDNs e config Tailwind
├── app.jsx                 ← root + roteamento por hash
├── favicon.svg
├── lib/
│   ├── data.jsx            ← constantes (aparelhos ANEEL, dicas, alertas)
│   └── ui.jsx              ← Card, Badge, Button, Progress, Toast, Tooltip
├── components/
│   └── navbar.jsx          ← navbar + drawer mobile
└── pages/
    ├── home.jsx
    ├── consumo.jsx
    ├── calculadora.jsx
    ├── alertas.jsx
    ├── dicas.jsx
    └── relatorio.jsx
```

---

## 🛠️ Stack

- **React 18** (UMD via CDN)
- **Babel Standalone** (transpila JSX no navegador)
- **Tailwind CSS 3.4** (via CDN, com config customizado para paleta verde)
- **Recharts** (gráficos de linha, área e barra)
- **Remix Icon** (ícones SVG)
- **localStorage** (persistência)

---

## 📊 Fontes dos dados

- **Tarifa média:** R$ 0,75/kWh (ANEEL)
- **Fator de emissão:** 0,0817 kg CO₂/kWh (ONS Brasil)
- **Média residencial:** 165 kWh/mês (ANEEL)
- **Potências dos aparelhos:** ANEEL / PROCEL
- **Dados climáticos:** IPCC, INPE, ANA, EPE

---

## 💾 Chaves do localStorage

| Chave | Conteúdo |
|---|---|
| `cuidaclima_consumo` | Array de registros mensais |
| `cuidaclima_meta` | % de redução desejada |
| `cuidaclima_aparelhos` | Estado dos aparelhos da calculadora |
| `cuidaclima_dicas` | IDs das dicas marcadas como aplicadas |
| `cuidaclima_nome` | Nome do usuário (relatório) |

Para resetar tudo: abra o DevTools (F12) → Application → Local Storage → limpar.

---

## 📜 Licença

Projeto acadêmico de extensão universitária. Uso livre para fins educacionais.

— Feito com 💚 para o planeta.
