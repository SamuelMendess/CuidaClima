// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Calculadora de aparelhos
// ─────────────────────────────────────────────────────────

const { BarChart, Bar, XAxis: XBar, YAxis: YBar, CartesianGrid: CGBar, ResponsiveContainer: RCBar, Tooltip: TBar, Cell } = window.Recharts;

function PageCalculadora({ dados, setDados }) {
  const aparelhosState = dados.aparelhos;

  const setAparelho = (id, patch) => {
    const next = { ...aparelhosState, [id]: { ...(aparelhosState[id] || {}), ...patch } };
    setDados('aparelhos', next);
  };

  // Calcula consumo por aparelho
  const itens = APARELHOS.map(ap => {
    const st = aparelhosState[ap.id] || { ativo: false, horas: ap.horas };
    const horas = st.horas ?? ap.horas;
    const ativo = !!st.ativo;
    const kwhMes = ativo ? calcKwhMes({ ...ap, horas }) : 0;
    return { ...ap, ativo, horas, kwhMes };
  });

  const totalKwh = itens.reduce((s, i) => s + i.kwhMes, 0);
  const custo = totalKwh * TARIFA_KWH;
  const co2 = totalKwh * FATOR_CO2;
  const arvores = co2 / CO2_POR_ARVORE_MES;
  const kmCarro = co2 * KM_CARRO_POR_KG_CO2;
  const nivel = nivelPorKwh(totalKwh);

  // Top 5
  const top5 = [...itens].filter(i => i.ativo).sort((a, b) => b.kwhMes - a.kwhMes).slice(0, 5)
    .map(i => ({ name: i.nome, kwh: +i.kwhMes.toFixed(1), emoji: i.emoji }));

  const limparTudo = () => {
    setDados('aparelhos', {});
    toast('Calculadora reiniciada');
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-5 lg:px-8 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <SectionHeading
          eyebrow="Mapeie sua casa"
          title="Calculadora de consumo"
          subtitle="Descubra quais aparelhos mais consomem na sua casa. Potências baseadas em dados ANEEL/PROCEL."
        />
        <Button variant="ghost" icon="restart-line" onClick={limparTudo}>Reiniciar</Button>
      </div>

      <div className="grid lg:grid-cols-[1.4fr,1fr] gap-6">
        {/* LISTA */}
        <div className="grid sm:grid-cols-2 gap-3">
          {itens.map(ap => (
            <button
              key={ap.id}
              onClick={() => setAparelho(ap.id, { ativo: !ap.ativo, horas: ap.horas })}
              className={cn(
                'cc-card p-4 text-left flex flex-col gap-3 group',
                ap.ativo && 'ring-2 ring-leaf/30 border-leaf/40 bg-leafSoft/20'
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn('cc-check', ap.ativo && 'on')}>
                  {ap.ativo && <i className="ri-check-line text-sm font-bold" />}
                </span>
                <div className="text-3xl">{ap.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-forest text-[15px] leading-tight">{ap.nome}</div>
                  <div className="text-xs text-ink-400 font-semibold">{ap.watts}W · ANEEL</div>
                </div>
              </div>
              <div onClick={e => e.stopPropagation()} className={cn('flex items-center gap-2 mt-1', !ap.ativo && 'opacity-60')}>
                {ap.continuo ? (
                  <div className="text-xs text-ink-500 italic flex-1 bg-mist rounded-lg px-3 py-2 border border-forestSoft">
                    Funcionamento contínuo (~108 kWh/mês padrão)
                  </div>
                ) : (
                  <>
                    <div className="text-xs eyebrow text-ink-400">h/dia</div>
                    <input
                      type="number" min="0" max="24" step="0.5"
                      value={ap.horas}
                      disabled={!ap.ativo}
                      onChange={e => setAparelho(ap.id, { horas: Math.min(24, Math.max(0, +e.target.value || 0)) })}
                      className="cc-input !py-1.5 !px-2 w-20 text-center font-bold text-leaf"
                    />
                  </>
                )}
                <div className="ml-auto text-right">
                  <div className="text-xs text-ink-400 font-semibold">kWh/mês</div>
                  <div className={cn('font-display font-bold text-lg leading-none', ap.ativo ? 'text-leaf' : 'text-ink-300')}>
                    {ap.ativo ? fmtNum(ap.kwhMes, 1) : '0'}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* PAINEL DE RESULTADO */}
        <div className="flex flex-col gap-4">
          <Card className="leaf-grad text-white border-leaf">
            <div className="eyebrow text-white/80">Total estimado</div>
            <div className="font-display font-bold text-6xl mt-2 leading-none">
              {fmtNum(totalKwh, 0)}<span className="text-2xl ml-2 font-semibold">kWh/mês</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-white/15 backdrop-blur rounded-xl p-3">
                <div className="text-xs text-white/75 font-bold uppercase tracking-wider">Custo</div>
                <div className="font-display font-bold text-2xl mt-1">{fmtMoeda(custo)}</div>
              </div>
              <div className="bg-white/15 backdrop-blur rounded-xl p-3">
                <div className="text-xs text-white/75 font-bold uppercase tracking-wider">CO₂/mês</div>
                <div className="font-display font-bold text-2xl mt-1">{fmtNum(co2, 1)} kg</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="bg-white/10 rounded-xl p-3 flex items-center gap-2">
                <span className="text-2xl">🌳</span>
                <div>
                  <div className="font-display font-bold text-xl leading-none">{fmtNum(arvores, 1)}</div>
                  <div className="text-[11px] text-white/80 font-semibold mt-0.5">árvores p/ absorver</div>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 flex items-center gap-2">
                <span className="text-2xl">🚗</span>
                <div>
                  <div className="font-display font-bold text-xl leading-none">{fmtNum(kmCarro, 0)} km</div>
                  <div className="text-[11px] text-white/80 font-semibold mt-0.5">de carro popular</div>
                </div>
              </div>
            </div>
          </Card>

          {/* NÍVEL */}
          <NivelCard nivel={nivel} totalKwh={totalKwh} />
        </div>
      </div>

      {/* TOP 5 BARRAS */}
      <Card className="mt-6">
        <div className="flex items-center gap-3 mb-5">
          <IconBubble emoji="🏆" size={44} bg="#fef3c7" color="#f59e0b" />
          <div>
            <h3 className="font-display font-bold text-xl text-forest">Top 5 vilões da sua casa</h3>
            <p className="text-sm text-ink-500">Os aparelhos que mais consomem energia no seu setup.</p>
          </div>
        </div>
        {top5.length === 0 ? (
          <EmptyState
            icon="🔌"
            title="Nenhum aparelho selecionado"
            desc="Marque os aparelhos que você usa em casa para ver o ranking de consumo."
          />
        ) : (
          <div style={{ width: '100%', height: 60 + top5.length * 56 }}>
            <RCBar>
              <BarChart data={top5} layout="vertical" margin={{ top: 10, right: 40, left: 0, bottom: 0 }} barSize={22}>
                <CGBar strokeDasharray="3 3" stroke="#dcfce7" horizontal={false} />
                <XBar type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YBar type="category" dataKey="name" stroke="#1a4731" fontSize={13} tickLine={false} axisLine={false} width={170} tick={{ fontWeight: 600 }} />
                <TBar content={<RechartsTooltip formatter={(v) => `${fmtNum(v, 1)} kWh/mês`} />} cursor={{ fill: '#dcfce7', opacity: 0.4 }} />
                <Bar dataKey="kwh" name="kWh/mês" radius={[0, 8, 8, 0]} label={{ position: 'right', formatter: (v) => `${fmtNum(v, 0)} kWh`, fill: '#1a4731', fontWeight: 700, fontSize: 12 }}>
                  {top5.map((_, i) => (
                    <Cell key={i} fill={['#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0'][i]} />
                  ))}
                </Bar>
              </BarChart>
            </RCBar>
          </div>
        )}
      </Card>
    </div>
  );
}

function NivelCard({ nivel, totalKwh }) {
  const acimaDaMedia = totalKwh > MEDIA_NACIONAL_KWH;
  return (
    <Card style={{ background: nivel.corBg, borderColor: nivel.corBorder }}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <Badge size="lg" color="gray" style={{ background: nivel.cor, color: '#fff', border: 'none' }}>
          {nivel.emoji} {nivel.label.toUpperCase()}
        </Badge>
        <span className="text-3xl">{nivel.emoji}</span>
      </div>
      <h3 className="font-display font-bold text-2xl mb-2" style={{ color: nivel.cor }}>
        Nível de consciência: {nivel.label}
      </h3>
      <p className="text-[15px] text-ink-700 leading-relaxed mb-4">{nivel.msg}</p>
      <div className="bg-white/70 rounded-xl px-4 py-3 text-sm flex items-center justify-between">
        <span className="font-semibold text-forest">Média nacional ANEEL</span>
        <span className="font-bold tabular-nums" style={{ color: acimaDaMedia ? '#dc2626' : '#16a34a' }}>
          {totalKwh > 0 ? (acimaDaMedia ? '+' : '') : ''}{totalKwh > 0 ? fmtNum(totalKwh - MEDIA_NACIONAL_KWH, 0) : '—'} kWh
        </span>
      </div>
    </Card>
  );
}

window.PageCalculadora = PageCalculadora;
