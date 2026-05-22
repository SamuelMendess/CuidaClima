// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Relatório (printable)
// ─────────────────────────────────────────────────────────

const RechartsR = window.Recharts;

function PageRelatorio({ dados, setDados, navigate }) {
  const { consumo, meta, aparelhos, dicas, nome } = dados;

  // Métricas do consumo
  const mediaKwh = consumo.length ? consumo.reduce((s, r) => s + r.kwh, 0) / consumo.length : 0;
  const mediaValor = consumo.length ? consumo.reduce((s, r) => s + r.valor, 0) / consumo.length : 0;

  // Métricas da calculadora
  const itens = APARELHOS.map(ap => {
    const st = aparelhos[ap.id] || {};
    const horas = st.horas ?? ap.horas;
    const ativo = !!st.ativo;
    return { ...ap, ativo, horas, kwhMes: ativo ? calcKwhMes({ ...ap, horas }) : 0 };
  });
  const calcKwh = itens.reduce((s, i) => s + i.kwhMes, 0);

  // Base: prefere consumo histórico real; fallback para calculadora
  const baseKwh = consumo.length ? mediaKwh : calcKwh;
  const baseValor = consumo.length ? mediaValor : calcKwh * TARIFA_KWH;
  const co2Mes = baseKwh * FATOR_CO2;
  const co2Ano = co2Mes * 12;
  const nivel = baseKwh > 0 ? nivelPorKwh(baseKwh) : null;
  const economiaAno = baseValor * (meta / 100) * 12;
  const co2EvitadoAno = baseKwh * (meta / 100) * FATOR_CO2 * 12;
  const arvoresEquiv = co2EvitadoAno / 22; // ~22 kg CO₂/ano por árvore

  const top3 = [...itens].filter(i => i.ativo).sort((a, b) => b.kwhMes - a.kwhMes).slice(0, 3)
    .map(i => ({ name: i.nome.length > 16 ? i.nome.slice(0, 14) + '…' : i.nome, kwh: +i.kwhMes.toFixed(1) }));

  const linhaConsumo = consumo.map(r => ({ label: `${MESES[r.mes]}/${String(r.ano).slice(2)}`, kWh: r.kwh }));

  // Recomendações por nível
  const recomendacoesPorNivel = {
    critico:     [3, 2, 4],   // ar 23, chuveiro, standby
    alto:        [2, 3, 1],   // chuveiro, ar, LED
    moderado:    [1, 5, 8],   // LED, lavadora eco, vazamentos
    consciente:  [10, 11, 13],// reciclagem, compostagem, bike
    sustentavel: [16, 17, 7], // local, conserto, água ar
  };
  const recIds = nivel ? recomendacoesPorNivel[nivel.id] : [1, 2, 3];
  const recomendacoes = recIds.map(id => DICAS.find(d => d.id === id)).filter(Boolean);

  const hoje = new Date();
  const dataStr = hoje.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const semDados = !consumo.length && calcKwh === 0;

  return (
    <div className="page-enter max-w-5xl mx-auto px-5 lg:px-8 py-10 page-relatorio">
      {/* HEADER (no-print) */}
      <div className="no-print flex items-end justify-between flex-wrap gap-4 mb-8">
        <SectionHeading
          eyebrow="Seu perfil energético"
          title="Relatório CuidaClima"
          subtitle="Resumo completo do seu consumo, pegada de CO₂ e potencial de economia — pronto para imprimir e compartilhar."
        />
        <Button variant="primary" icon="printer-line" onClick={() => window.print()}>
          Imprimir relatório
        </Button>
      </div>

      {/* CONTROLES TOPO */}
      <div className="no-print mb-6">
        <Card>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="w-14 h-14 rounded-2xl leaf-grad flex items-center justify-center text-2xl">👋</div>
            <div className="flex-1 min-w-[200px]">
              <label className="eyebrow text-ink-500 block mb-1">Como posso te chamar?</label>
              <input
                type="text" maxLength="40" placeholder="Seu nome (opcional)"
                value={nome} onChange={e => setDados('nome', e.target.value)}
                className="cc-input"
              />
            </div>
          </div>
        </Card>
      </div>

      {semDados ? (
        <EmptyState
          icon="📋"
          title="Ainda não temos dados suficientes"
          desc="Para gerar seu relatório, registre pelo menos um mês de consumo OU complete a calculadora de aparelhos."
          action={
            <div className="flex gap-3 flex-wrap justify-center">
              <Button onClick={() => navigate('consumo')} icon="line-chart-line">Registrar consumo</Button>
              <Button variant="ghost" onClick={() => navigate('calculadora')} icon="calculator-line">Abrir calculadora</Button>
            </div>
          }
        />
      ) : (
        <>
          {/* CAPA DO RELATÓRIO */}
          <div className="cc-card-flat p-8 md:p-10 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 leaf-grad opacity-10 rounded-full -translate-y-1/3 translate-x-1/3" />
            <div className="relative">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="eyebrow text-leaf mb-2">Relatório CuidaClima</div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-forest leading-tight">
                    {nome ? `Perfil energético de ${nome}` : 'Seu perfil energético'}
                  </h2>
                  <p className="mt-2 text-ink-500">Gerado em {dataStr}</p>
                </div>
                {nivel && (
                  <div className="text-center px-6 py-4 rounded-2xl" style={{ background: nivel.corBg, border: `1px solid ${nivel.corBorder}` }}>
                    <div className="text-4xl">{nivel.emoji}</div>
                    <div className="font-display font-bold text-xl mt-1" style={{ color: nivel.cor }}>{nivel.label}</div>
                    <div className="text-[10px] eyebrow text-ink-500 mt-1">Nível</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* MÉTRICAS PRINCIPAIS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <MetricCard label="Consumo médio" value={`${fmtNum(baseKwh, 0)} kWh`} sub="por mês" color="#16a34a" icon="🔌" />
            <MetricCard label="Conta média" value={fmtMoeda(baseValor)} sub="por mês" color="#0f4c75" icon="💰" />
            <MetricCard label="Pegada de carbono" value={`${fmtNum(co2Mes, 1)} kg`} sub={`${fmtNum(co2Ano, 0)} kg/ano`} color="#ea580c" icon="🌍" />
            <MetricCard label="Dicas aplicadas" value={`${dicas.length}/${DICAS.length}`} sub={`${Math.round((dicas.length / DICAS.length) * 100)}% completo`} color="#15803d" icon="✅" />
          </div>

          {/* GRÁFICOS */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card>
              <h4 className="font-display font-bold text-lg text-forest mb-1">Histórico de consumo</h4>
              <p className="text-sm text-ink-500 mb-4">Evolução mensal em kWh</p>
              {linhaConsumo.length === 0 ? (
                <div className="text-sm text-ink-400 italic py-12 text-center">Sem registros mensais ainda.</div>
              ) : (
                <div style={{ width: '100%', height: 200 }}>
                  <RechartsR.ResponsiveContainer>
                    <RechartsR.AreaChart data={linhaConsumo} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="histKwh" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#16a34a" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <RechartsR.CartesianGrid strokeDasharray="3 3" stroke="#dcfce7" vertical={false} />
                      <RechartsR.XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <RechartsR.YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <RechartsR.Tooltip content={<RechartsTooltip formatter={(v) => `${fmtNum(v, 0)} kWh`} />} />
                      <RechartsR.Area type="monotone" dataKey="kWh" stroke="#16a34a" strokeWidth={2.5} fill="url(#histKwh)" />
                    </RechartsR.AreaChart>
                  </RechartsR.ResponsiveContainer>
                </div>
              )}
            </Card>

            <Card>
              <h4 className="font-display font-bold text-lg text-forest mb-1">Top 3 aparelhos</h4>
              <p className="text-sm text-ink-500 mb-4">Os maiores consumidores da sua casa</p>
              {top3.length === 0 ? (
                <div className="text-sm text-ink-400 italic py-12 text-center">Calculadora não preenchida.</div>
              ) : (
                <div style={{ width: '100%', height: 200 }}>
                  <RechartsR.ResponsiveContainer>
                    <RechartsR.BarChart data={top3} layout="vertical" margin={{ top: 5, right: 30, left: 0, bottom: 0 }} barSize={20}>
                      <RechartsR.CartesianGrid strokeDasharray="3 3" stroke="#dcfce7" horizontal={false} />
                      <RechartsR.XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <RechartsR.YAxis type="category" dataKey="name" stroke="#1a4731" fontSize={12} tickLine={false} axisLine={false} width={120} tick={{ fontWeight: 600 }} />
                      <RechartsR.Tooltip content={<RechartsTooltip formatter={(v) => `${fmtNum(v, 1)} kWh`} />} cursor={{ fill: '#dcfce7', opacity: 0.4 }} />
                      <RechartsR.Bar dataKey="kwh" radius={[0, 8, 8, 0]} label={{ position: 'right', formatter: (v) => `${fmtNum(v, 0)}`, fill: '#1a4731', fontWeight: 700, fontSize: 11 }}>
                        {top3.map((_, i) => <RechartsR.Cell key={i} fill={['#16a34a', '#22c55e', '#4ade80'][i]} />)}
                      </RechartsR.Bar>
                    </RechartsR.BarChart>
                  </RechartsR.ResponsiveContainer>
                </div>
              )}
            </Card>
          </div>

          {/* RECOMENDAÇÕES */}
          <Card className="mb-6">
            <div className="flex items-center gap-3 mb-5">
              <IconBubble emoji="🎯" size={44} bg="#fef3c7" color="#f59e0b" />
              <div>
                <h3 className="font-display font-bold text-xl text-forest">Recomendações personalizadas</h3>
                <p className="text-sm text-ink-500">Com base no seu perfil <strong>{nivel?.label}</strong>, recomendamos focar em:</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-3">
              {recomendacoes.map((d, i) => (
                <div key={d.id} className="rounded-2xl p-5 border border-forestSoft bg-mist">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-leaf text-white font-bold flex items-center justify-center text-sm">{i + 1}</div>
                    <span className="text-2xl">{d.icone}</span>
                  </div>
                  <h4 className="font-bold text-forest text-[15px] leading-tight">{d.titulo}</h4>
                  <p className="text-xs text-ink-500 mt-2 leading-relaxed">{d.desc}</p>
                  <div className="mt-3 text-xs font-bold text-leaf">↑ {d.impacto}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* IMPACTO */}
          <Card className="mb-8 leaf-grad text-white border-leaf">
            <div className="grid md:grid-cols-[1fr,auto] gap-6 items-center">
              <div>
                <div className="eyebrow text-white/80 mb-2">Mensagem de impacto</div>
                <h3 className="font-display font-bold text-2xl md:text-3xl leading-tight">
                  Se reduzir <span className="underline decoration-leafLight">{meta}%</span> do consumo, em 1 ano você vai…
                </h3>
                <div className="mt-5 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-white/75 font-bold uppercase tracking-wider">economizar</div>
                    <div className="font-display font-bold text-3xl mt-1">{fmtMoeda(economiaAno)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-white/75 font-bold uppercase tracking-wider">evitar</div>
                    <div className="font-display font-bold text-3xl mt-1">{fmtNum(co2EvitadoAno, 0)} kg</div>
                    <div className="text-[10px] text-white/70 font-semibold">de CO₂</div>
                  </div>
                  <div>
                    <div className="text-xs text-white/75 font-bold uppercase tracking-wider">equivalente a</div>
                    <div className="font-display font-bold text-3xl mt-1">{fmtNum(arvoresEquiv, 0)}</div>
                    <div className="text-[10px] text-white/70 font-semibold">árvores plantadas 🌳</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* RODAPÉ DO RELATÓRIO */}
          <div className="text-center py-8 border-t border-forestSoft">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl leaf-grad flex items-center justify-center">
                <i className="ri-plant-fill text-white" />
              </div>
              <div className="font-display font-bold text-forest text-lg">CuidaClima</div>
            </div>
            <p className="text-xs text-ink-500">
              Gerado pelo CuidaClima · Projeto de Extensão ADS · ODS 13 — Ação Climática · Universidade Cruzeiro do Sul
            </p>
            <p className="text-[11px] text-ink-400 mt-1">
              Dados de referência: ANEEL (tarifa), ONS (fator de emissão), PROCEL, INPE, EPE
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function MetricCard({ label, value, sub, color, icon }) {
  return (
    <div className="cc-card-flat !p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="eyebrow text-ink-400">{label}</div>
        <span className="text-xl">{icon}</span>
      </div>
      <div className="font-display font-bold text-2xl leading-none" style={{ color }}>{value}</div>
      <div className="text-xs text-ink-400 mt-1.5 font-semibold">{sub}</div>
    </div>
  );
}

window.PageRelatorio = PageRelatorio;
