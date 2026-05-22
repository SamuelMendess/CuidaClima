// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Alertas Climáticos
// ─────────────────────────────────────────────────────────

function PageAlertas({ dados, navigate }) {
  // Dados personalizados a partir da calculadora
  const aparelhosState = dados.aparelhos;
  const totalKwh = APARELHOS.reduce((sum, ap) => {
    const st = aparelhosState[ap.id];
    if (!st?.ativo) return sum;
    return sum + calcKwhMes({ ...ap, horas: st.horas ?? ap.horas });
  }, 0);
  const temDados = totalKwh > 0;
  const nivel = temDados ? nivelPorKwh(totalKwh) : null;
  const co2 = totalKwh * FATOR_CO2;
  const kmEquivalente = co2 * KM_CARRO_POR_KG_CO2;

  return (
    <div className="page-enter">
      {/* HEADER ALERTA */}
      <section className="heat-grad border-b border-red-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-3 h-3 rounded-full bg-danger-500 animate-pulseDot" />
            <span className="eyebrow text-danger-500">Estado de alerta · IPCC 2024</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-forest leading-[1.1] max-w-3xl">
            O clima está em <span className="text-danger-500">emergência</span>.
          </h1>
          <p className="mt-4 text-lg text-ink-700 max-w-2xl">
            Já passamos de <strong>1.2°C</strong> de aquecimento. A janela para evitar danos irreversíveis está fechando — entender os sinais é o primeiro passo.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        {/* TERMÔMETRO PARIS */}
        <Card className="mb-10 p-8">
          <div className="flex items-center gap-3 mb-1">
            <IconBubble emoji="🌡️" bg="#fee2e2" color="#dc2626" size={48} />
            <div>
              <h3 className="font-display font-bold text-2xl text-forest">Termômetro do Acordo de Paris</h3>
              <p className="text-sm text-ink-500">Aquecimento global em relação ao período pré-industrial (1850-1900)</p>
            </div>
          </div>

          <div className="mt-8 relative">
            <div className="h-6 rounded-full thermo-grad relative overflow-hidden shadow-inner">
              {/* Marcador atual 1.2°C → 60% (0 a 2.0) */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white border-[3px] border-danger-500 shadow-[0_0_0_4px_rgba(220,38,38,0.25)] animate-pulseDot" style={{ left: '60%' }} />
              {/* Linha meta 1.5°C → 75% */}
              <div className="absolute top-0 bottom-0 w-0.5 bg-white" style={{ left: '75%' }} />
            </div>

            <div className="mt-3 grid grid-cols-5 text-center text-xs">
              <div>
                <div className="font-bold text-forest text-base">0°C</div>
                <div className="text-ink-400 mt-0.5">pré-industrial</div>
              </div>
              <div>
                <div className="font-bold text-forest text-base">1.0°C</div>
                <div className="text-ink-400 mt-0.5">anos 2000</div>
              </div>
              <div>
                <div className="font-bold text-danger-500 text-base">1.2°C</div>
                <div className="text-danger-500 font-bold mt-0.5">HOJE</div>
              </div>
              <div>
                <div className="font-bold text-orange-600 text-base">1.5°C</div>
                <div className="text-orange-600 font-bold mt-0.5">meta Paris</div>
              </div>
              <div>
                <div className="font-bold text-red-800 text-base">2.0°C</div>
                <div className="text-red-800 mt-0.5">catástrofe</div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-3 text-center">
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <div className="eyebrow text-orange-600">Meta Paris</div>
              <div className="font-display font-bold text-2xl text-orange-600 mt-1">1.5°C</div>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <div className="eyebrow text-danger-500">Atual</div>
              <div className="font-display font-bold text-2xl text-danger-500 mt-1">1.2°C</div>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <div className="eyebrow text-amber-600">Restam</div>
              <div className="font-display font-bold text-2xl text-amber-600 mt-1">0.3°C</div>
            </div>
          </div>
        </Card>

        {/* ALERTA PERSONALIZADO */}
        {temDados ? (
          <Card className="mb-10 p-8" style={{ background: nivel.corBg, borderColor: nivel.corBorder }}>
            <div className="grid md:grid-cols-[auto,1fr,auto] gap-6 items-center">
              <div className="w-20 h-20 rounded-3xl bg-white shadow-md flex items-center justify-center text-4xl">
                {nivel.emoji}
              </div>
              <div>
                <Badge size="md" style={{ background: nivel.cor, color: '#fff', border: 'none' }}>
                  Alerta personalizado · {nivel.label.toUpperCase()}
                </Badge>
                <h3 className="font-display font-bold text-2xl text-forest mt-3 leading-tight">
                  Seu consumo emite <span style={{ color: nivel.cor }}>{fmtNum(co2, 1)} kg de CO₂/mês</span>
                </h3>
                <p className="mt-2 text-ink-700">
                  Isso equivale a dirigir <strong>{fmtNum(kmEquivalente, 0)} km</strong> de carro popular — ou queimar <strong>{fmtNum(co2 / 2.31, 1)} litros</strong> de gasolina. Cada kWh economizado é uma vitória.
                </p>
              </div>
              <Button variant="dark" onClick={() => navigate('dicas')} icon="lightbulb-flash-line" className="hidden md:inline-flex">
                Ver dicas
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="mb-10 p-8 bg-cyan-50 border-cyan-200">
            <div className="grid md:grid-cols-[auto,1fr,auto] gap-6 items-center">
              <div className="w-20 h-20 rounded-3xl bg-white shadow-md flex items-center justify-center text-4xl">
                📊
              </div>
              <div>
                <Badge color="teal" size="md">Análise personalizada</Badge>
                <h3 className="font-display font-bold text-2xl text-forest mt-3 leading-tight">
                  Quer ver o seu impacto pessoal?
                </h3>
                <p className="mt-2 text-ink-700">
                  Use a calculadora para descobrir quanto a sua casa emite por mês e como você se compara com a média nacional.
                </p>
              </div>
              <Button onClick={() => navigate('calculadora')} icon="calculator-line" className="hidden md:inline-flex">
                Calcular agora
              </Button>
            </div>
          </Card>
        )}

        {/* GRID DE ALERTAS */}
        <SectionHeading
          eyebrow="Sinais do planeta"
          title="6 alertas que você precisa conhecer"
          subtitle="Dados oficiais de INPE, ANA, IPCC e EPE — o que está acontecendo agora, no Brasil e no mundo."
        />
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALERTAS_CARDS.map(a => (
            <AlertaCard key={a.id} a={a} />
          ))}
        </div>

        {/* TIMELINE */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Cenário sem mudanças"
            title="O que acontece se nada mudar?"
            subtitle="Projeções com base em modelos do IPCC, INPE e cenários da ONU. Cada década traz consequências mais graves — e cada ação hoje as adia."
          />
          <div className="mt-10 relative">
            {/* Linha vertical */}
            <div className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-amber-400 via-orange-500 to-red-800 rounded-full" />
            <div className="flex flex-col gap-10">
              {TIMELINE.map((t, i) => (
                <div key={t.ano} className={cn('relative grid md:grid-cols-2 md:gap-12 items-center', i % 2 === 1 && 'md:[direction:rtl]')}>
                  {/* Bolinha */}
                  <div className="absolute left-0 md:left-1/2 top-3 md:top-1/2 md:-translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-[3px] flex items-center justify-center text-xs font-bold z-10 shadow-md" style={{ borderColor: t.cor, color: t.cor }}>
                    {t.ano.slice(2)}
                  </div>
                  <div className="pl-14 md:pl-0 md:[direction:ltr] md:text-right md:pr-12 md:odd:text-left md:odd:pl-12 md:odd:pr-0">
                    <div className="hidden md:block" />
                  </div>
                  <div className={cn('pl-14 md:pl-0 md:[direction:ltr]', i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right')}>
                    <Card className="!p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-display font-bold text-3xl" style={{ color: t.cor }}>{t.ano}</span>
                      </div>
                      <h4 className="font-bold text-forest text-lg leading-tight">{t.titulo}</h4>
                      <p className="text-sm text-ink-500 mt-2 leading-relaxed">{t.desc}</p>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <Card className="mt-16 p-8 bg-forest text-white border-forest">
          <div className="grid md:grid-cols-[1fr,auto] gap-6 items-center">
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl">A boa notícia: nada disso é destino.</h3>
              <p className="mt-2 text-white/85 max-w-2xl">
                Cada kWh, cada banho curto, cada caronas conta. Aplique as dicas e acompanhe seu impacto no relatório.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Button variant="primary" onClick={() => navigate('dicas')} icon="lightbulb-flash-line">Ver dicas</Button>
              <Button variant="ghost" onClick={() => navigate('relatorio')} icon="file-chart-line">Meu relatório</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function AlertaCard({ a }) {
  const corPorNivel = {
    'CRÍTICO':     { bg: '#fef2f2', border: '#fecaca', text: '#dc2626' },
    'ALTO':        { bg: '#fff7ed', border: '#fed7aa', text: '#ea580c' },
    'MODERADO':    { bg: '#fffbeb', border: '#fde68a', text: '#d97706' },
    'INFORMATIVO': { bg: '#ecfeff', border: '#a5f3fc', text: '#0f4c75' },
  };
  const c = corPorNivel[a.nivel] || corPorNivel.MODERADO;
  return (
    <Card className="!p-6 flex flex-col gap-3" style={{ borderColor: c.border }}>
      <div className="flex items-start justify-between gap-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: c.bg }}>{a.icone}</div>
        <Badge size="sm" style={{ background: c.text, color: '#fff', border: 'none' }}>{a.nivel}</Badge>
      </div>
      <div className="font-display font-bold text-3xl" style={{ color: c.text }}>{a.dado}</div>
      <h4 className="font-bold text-forest text-lg leading-tight -mt-1">{a.titulo}</h4>
      <p className="text-sm text-ink-500 leading-relaxed">{a.desc}</p>
    </Card>
  );
}

window.PageAlertas = PageAlertas;
