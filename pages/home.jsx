// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Início
// ─────────────────────────────────────────────────────────

function PageHome({ navigate, dados }) {
  const { consumo, calculo } = dados;
  const ultimoMes = consumo[consumo.length - 1];
  const kwhAtual = ultimoMes ? ultimoMes.kwh : (calculo?.totalKwh || 0);
  const valorAtual = ultimoMes ? ultimoMes.valor : (calculo?.custo || 0);
  const co2Mes = kwhAtual * FATOR_CO2;
  const economia = valorAtual * 0.2;
  const nivel = kwhAtual > 0 ? nivelPorKwh(kwhAtual) : null;

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="hero-grad text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,.3) 0px, transparent 2px), radial-gradient(circle at 80% 60%, rgba(255,255,255,.2) 0px, transparent 2px)',
          backgroundSize: '60px 60px, 90px 90px',
        }} />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 md:py-24 relative">
          <div className="grid lg:grid-cols-[1.2fr,1fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-leafLight animate-pulseDot" />
                ODS 13 · Ação Climática
              </div>
              <h1 className="font-display font-bold text-4xl md:text-6xl mt-5 leading-[1.05] tracking-tight">
                Monitore seu impacto.<br />
                <span className="text-leafLight">Proteja o planeta.</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl leading-relaxed">
                Acompanhe seu consumo de energia, calcule sua pegada de carbono e descubra como pequenas ações fazem grande diferença.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('calculadora')}
                  className="h-13 px-7 rounded-xl bg-white text-forest font-bold text-base shadow-lg hover:bg-leafLight hover:text-white hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                >
                  <i className="ri-rocket-2-line" />
                  Começar Agora
                </button>
                <button
                  onClick={() => navigate('alertas')}
                  className="h-13 px-7 rounded-xl bg-white/10 backdrop-blur-md border border-white/25 text-white font-bold text-base hover:bg-white/20 transition-all inline-flex items-center gap-2"
                >
                  Ver alertas climáticos
                  <i className="ri-arrow-right-line" />
                </button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/75">
                <div className="flex items-center gap-2"><i className="ri-shield-check-fill text-leafLight" /> Dados ANEEL · ONS · INPE</div>
                <div className="flex items-center gap-2"><i className="ri-cloud-line text-leafLight" /> 100% no seu navegador</div>
                <div className="flex items-center gap-2"><i className="ri-leaf-line text-leafLight" /> Sem cadastro</div>
              </div>
            </div>

            {/* Hero decoration — planeta + folha */}
            <div className="hidden lg:block relative h-[420px]">
              <PlanetIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* RESUMO RÁPIDO */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 -mt-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ResumoCard
            icon="flashlight-line" emoji="⚡" color="#16a34a" bg="#dcfce7"
            label="Consumo atual"
            value={kwhAtual > 0 ? `${fmtNum(kwhAtual, 0)}` : '—'}
            unit={kwhAtual > 0 ? 'kWh / mês' : 'sem dados'}
            cta="Registrar"
            onCta={() => navigate('consumo')}
          />
          <ResumoCard
            icon="earth-line" emoji="🌍" color="#ea580c" bg="#fff7ed"
            label="Pegada de carbono"
            value={kwhAtual > 0 ? `${fmtNum(co2Mes, 1)}` : '—'}
            unit={kwhAtual > 0 ? 'kg CO₂ / mês' : 'calcule já'}
            cta="Calcular"
            onCta={() => navigate('calculadora')}
          />
          <ResumoCard
            icon="money-dollar-circle-line" emoji="💰" color="#0f4c75" bg="#e0f2fe"
            label="Economia potencial"
            value={valorAtual > 0 ? fmtMoeda(economia) : '—'}
            unit={valorAtual > 0 ? 'reduzindo 20%' : 'simule sua conta'}
            cta="Ver dicas"
            onCta={() => navigate('dicas')}
          />
          <ResumoCard
            icon="award-line" emoji="🏆"
            color={nivel?.cor || '#94a3b8'} bg={nivel?.corBg || '#f1f5f9'}
            label="Seu nível"
            value={nivel ? nivel.label : '—'}
            unit={nivel ? `${nivel.emoji} consciência climática` : 'comece para ver'}
            cta="Detalhes"
            onCta={() => navigate('relatorio')}
          />
        </div>
      </section>

      {/* ALERTA CLIMÁTICO */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 mt-14">
        <div className="cc-card overflow-hidden p-0 alert-grad border-red-200">
          <div className="p-6 md:p-10 grid md:grid-cols-[auto,1fr,auto] gap-6 md:gap-8 items-center">
            <div className="w-20 h-20 rounded-3xl bg-white shadow-md flex items-center justify-center text-4xl">
              🌡️
            </div>
            <div>
              <Badge color="danger" size="md" dot="bg-danger-500 animate-pulseDot">EMERGÊNCIA CLIMÁTICA</Badge>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-forest mt-3 leading-tight">
                O planeta aqueceu <span className="text-danger-500">1.2°C</span> acima do nível pré-industrial.
              </h3>
              <p className="mt-2 text-ink-700 text-[15px] md:text-base max-w-2xl">
                A meta do Acordo de Paris é limitar a <strong>1.5°C</strong>. Estamos perto — restam apenas <strong>0.3°C</strong> antes do ponto crítico.
              </p>
              <div className="mt-4 max-w-md">
                <div className="flex items-center justify-between text-xs font-bold text-ink-500 mb-1.5">
                  <span>0°C</span>
                  <span className="text-danger-500">1.2°C HOJE</span>
                  <span>1.5°C META</span>
                </div>
                <div className="h-3 rounded-full bg-white relative overflow-hidden">
                  <div className="h-full thermo-grad" style={{ width: '80%' }} />
                  <div className="absolute top-1/2 left-[80%] -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-danger-500 border-2 border-white shadow-[0_0_0_4px_rgba(220,38,38,0.25)] animate-pulseDot" />
                </div>
              </div>
            </div>
            <Button variant="dark" onClick={() => navigate('alertas')} icon="arrow-right-line" className="hidden md:inline-flex">
              Ver impactos
            </Button>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 mt-20">
        <SectionHeading
          eyebrow="Em 3 passos"
          title="Como funciona"
          subtitle="Comece pequeno. Acompanhe semanalmente. Veja seu impacto crescer."
        />
        <div className="mt-10 grid md:grid-cols-3 gap-6 relative">
          <StepCard
            n="01" icon="📊" titulo="Registre seu consumo mensal"
            desc="Anote os kWh e o valor da sua conta de luz. Em poucos meses você terá um histórico claro do que muda."
            cor="#16a34a"
            onClick={() => navigate('consumo')}
          />
          <StepCard
            n="02" icon="🔌" titulo="Calcule seus aparelhos"
            desc="Descubra quais aparelhos puxam mais energia — quase sempre são chuveiro, ar-condicionado e geladeira."
            cor="#0f4c75"
            onClick={() => navigate('calculadora')}
          />
          <StepCard
            n="03" icon="💡" titulo="Aplique dicas e evolua"
            desc="17 ações práticas, marcáveis como já aplicadas. Volte ao relatório e veja sua evolução com o tempo."
            cor="#f59e0b"
            onClick={() => navigate('dicas')}
          />
          {/* Setas */}
          <div className="hidden md:block absolute top-1/2 left-[33%] -translate-y-1/2 text-leaf text-2xl">→</div>
          <div className="hidden md:block absolute top-1/2 left-[66%] -translate-y-1/2 text-leaf text-2xl">→</div>
        </div>
      </section>

      {/* CTA secundário */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 mt-20 mb-20">
        <div className="cc-card p-8 md:p-12 leaf-grad text-white border-leaf">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <h3 className="font-display font-bold text-2xl md:text-3xl">
                Pronto para mapear sua casa?
              </h3>
              <p className="mt-2 text-white/85 text-[15px] md:text-base max-w-xl">
                Em 2 minutos a calculadora estima quanto cada aparelho consome, custa e emite — e indica em qual nível de consciência climática você está hoje.
              </p>
            </div>
            <button
              onClick={() => navigate('calculadora')}
              className="h-13 px-7 rounded-xl bg-white text-leaf font-bold text-base hover:-translate-y-0.5 hover:shadow-xl transition-all inline-flex items-center gap-2 self-start"
            >
              <i className="ri-calculator-line" />
              Abrir calculadora
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-forestSoft bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 grid md:grid-cols-[1fr,auto] gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl leaf-grad flex items-center justify-center">
              <i className="ri-plant-fill text-white text-xl" />
            </div>
            <div>
              <div className="font-display font-bold text-forest">CuidaClima</div>
              <div className="text-sm text-ink-500">Projeto de Extensão Universitária — ADS · Universidade Cruzeiro do Sul</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[#3F7E44] text-white flex flex-col items-center justify-center font-bold leading-none">
              <span className="text-[8px] tracking-wider">ODS</span>
              <span className="text-xl">13</span>
            </div>
            <div className="text-sm leading-tight">
              <div className="font-bold text-forest">Ação Contra a Mudança</div>
              <div className="text-ink-500">Global do Clima · ONU</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ResumoCard({ icon, emoji, color, bg, label, value, unit, cta, onCta }) {
  return (
    <button onClick={onCta} className="cc-card p-5 text-left flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <IconBubble emoji={emoji} color={color} bg={bg} size={44} />
        <i className="ri-arrow-right-up-line text-ink-300 group-hover:text-leaf" />
      </div>
      <div className="eyebrow text-ink-400">{label}</div>
      <div>
        <div className="font-display font-bold text-3xl text-forest leading-none" style={{ color }}>
          {value}
        </div>
        <div className="text-xs text-ink-400 mt-1.5 font-semibold">{unit}</div>
      </div>
      <div className="text-xs font-bold text-leaf mt-1 inline-flex items-center gap-1">
        {cta} <i className="ri-arrow-right-line" />
      </div>
    </button>
  );
}

function StepCard({ n, icon, titulo, desc, cor, onClick }) {
  return (
    <button onClick={onClick} className="cc-card p-7 text-left flex flex-col items-start gap-4 hover:-translate-y-1">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{icon}</span>
        <span className="font-display font-bold text-3xl" style={{ color: cor + '40' }}>{n}</span>
      </div>
      <h3 className="font-display font-bold text-xl text-forest leading-tight">{titulo}</h3>
      <p className="text-ink-500 text-[15px] leading-relaxed">{desc}</p>
      <span className="mt-auto text-sm font-bold inline-flex items-center gap-1" style={{ color: cor }}>
        Começar <i className="ri-arrow-right-line" />
      </span>
    </button>
  );
}

function PlanetIllustration() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full">
      <defs>
        <radialGradient id="pl1" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="60%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#0f3322" />
        </radialGradient>
        <radialGradient id="pl2" cx="50%" cy="50%">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(74, 222, 128, 0.3)" />
        </radialGradient>
      </defs>
      {/* Glow ring */}
      <circle cx="200" cy="200" r="180" fill="url(#pl2)" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 6" />
      {/* Planet */}
      <circle cx="200" cy="200" r="130" fill="url(#pl1)" />
      {/* Continents (abstract) */}
      <g fill="#4ade80" opacity="0.85">
        <path d="M140 150 Q170 130 200 145 Q220 165 210 195 Q190 215 165 200 Q145 185 140 150 Z" />
        <path d="M225 175 Q260 170 270 200 Q265 230 240 235 Q220 220 225 175 Z" />
        <path d="M155 235 Q185 240 195 270 Q170 285 145 270 Q140 250 155 235 Z" />
        <path d="M250 130 Q280 135 270 160 Q250 165 250 130 Z" />
      </g>
      {/* Highlight */}
      <ellipse cx="170" cy="160" rx="40" ry="25" fill="rgba(255,255,255,0.18)" />
      {/* Leaf */}
      <g transform="translate(280, 90) rotate(-20)">
        <path d="M0 40 Q -10 0 30 -10 Q 50 5 35 30 Q 20 45 0 40 Z" fill="#bbf7d0" />
        <path d="M5 35 Q 20 20 30 0" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Sparkles */}
      <circle cx="80" cy="90" r="2" fill="#bbf7d0" />
      <circle cx="340" cy="280" r="2" fill="#bbf7d0" />
      <circle cx="60" cy="280" r="1.5" fill="#bbf7d0" />
      <circle cx="320" cy="120" r="1.5" fill="#bbf7d0" />
    </svg>
  );
}

window.PageHome = PageHome;
