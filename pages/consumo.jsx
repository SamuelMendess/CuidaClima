// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Meu Consumo
// ─────────────────────────────────────────────────────────

const { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip: RTooltip, Legend, Area, AreaChart } = window.Recharts;

function PageConsumo({ dados, setDados }) {
  const { consumo, meta } = dados;
  const hoje = new Date();
  const [mes, setMes] = React.useState(hoje.getMonth());
  const [ano, setAno] = React.useState(hoje.getFullYear());
  const [kwh, setKwh] = React.useState('');
  const [valor, setValor] = React.useState('');
  const [erro, setErro] = React.useState('');

  const adicionar = (e) => {
    e?.preventDefault?.();
    setErro('');
    const k = parseFloat(kwh);
    const v = parseFloat(valor);
    if (!k || k <= 0) { setErro('Informe o consumo em kWh.'); return; }
    if (!v || v <= 0) { setErro('Informe o valor da conta em R$.'); return; }
    const id = `${ano}-${String(mes).padStart(2, '0')}`;
    if (consumo.some(r => r.id === id)) { setErro('Já existe registro para este mês.'); return; }
    const novo = { id, mes, ano, kwh: k, valor: v, criadoEm: Date.now() };
    const next = [...consumo, novo].sort((a, b) => (a.ano - b.ano) || (a.mes - b.mes));
    setDados('consumo', next);
    setKwh(''); setValor('');
    toast('Registro adicionado!');
  };

  const deletar = (id) => {
    setDados('consumo', consumo.filter(r => r.id !== id));
    toast('Registro removido');
  };

  // Dados gráfico
  const grafData = consumo.map(r => ({
    label: `${MESES[r.mes]}/${String(r.ano).slice(2)}`,
    kWh: r.kwh,
    Valor: r.valor,
  }));

  // Meta
  const ultimosDois = consumo.slice(-2);
  const baseKwh = consumo.length ? consumo[0].kwh : 0;
  const atualKwh = consumo.length ? consumo[consumo.length - 1].kwh : 0;
  const alvoKwh = baseKwh * (1 - meta / 100);
  const reducaoNecessaria = Math.max(0, atualKwh - alvoKwh);
  const reducaoFeita = Math.max(0, baseKwh - atualKwh);
  const progressoMeta = baseKwh > 0 ? Math.min(100, (reducaoFeita / (baseKwh * meta / 100)) * 100) : 0;

  // Simulador
  const mediaValor = consumo.length ? (consumo.reduce((s, r) => s + r.valor, 0) / consumo.length) : 0;
  const economiaMensal = mediaValor * (meta / 100);
  const economiaAnual = economiaMensal * 12;

  return (
    <div className="page-enter max-w-7xl mx-auto px-5 lg:px-8 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <SectionHeading
          eyebrow="Painel pessoal"
          title="Meu consumo de energia"
          subtitle="Anote mês a mês a sua conta de luz. O CuidaClima calcula automaticamente sua pegada de CO₂ e mostra sua evolução."
        />
        <Badge color="leaf" size="lg" dot="bg-leaf">
          {consumo.length} {consumo.length === 1 ? 'registro' : 'registros'}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-[1fr,1.4fr] gap-6">
        {/* FORM */}
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <IconBubble emoji="📝" size={44} />
            <div>
              <h3 className="font-display font-bold text-xl text-forest">Registrar novo mês</h3>
              <p className="text-sm text-ink-500">Pegue a conta de luz e preencha abaixo.</p>
            </div>
          </div>
          <form onSubmit={adicionar} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="eyebrow text-ink-500 block mb-1.5">Mês</label>
                <select className="cc-input" value={mes} onChange={e => setMes(+e.target.value)}>
                  {MESES_FULL.map((m, i) => <option key={i} value={i}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="eyebrow text-ink-500 block mb-1.5">Ano</label>
                <select className="cc-input" value={ano} onChange={e => setAno(+e.target.value)}>
                  {[ano - 1, ano, ano + 1].map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="eyebrow text-ink-500 block mb-1.5 flex items-center gap-1.5">
                Consumo (kWh)
                <Tooltip text="Veja no campo 'Consumo em kWh' da sua fatura">
                  <i className="ri-information-line text-ink-400 cursor-help" />
                </Tooltip>
              </label>
              <input type="number" step="0.01" className="cc-input" value={kwh} onChange={e => setKwh(e.target.value)} placeholder="ex: 178" />
            </div>
            <div>
              <label className="eyebrow text-ink-500 block mb-1.5">Valor da conta (R$)</label>
              <input type="number" step="0.01" className="cc-input" value={valor} onChange={e => setValor(e.target.value)} placeholder="ex: 142,50" />
            </div>
            {erro && (
              <div className="flex items-center gap-2 text-sm text-danger-500 font-semibold bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <i className="ri-error-warning-line" /> {erro}
              </div>
            )}
            <Button type="submit" icon="add-line">Adicionar registro</Button>
          </form>
        </Card>

        {/* GRÁFICO */}
        <Card>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <IconBubble emoji="📈" size={44} />
              <div>
                <h3 className="font-display font-bold text-xl text-forest">Evolução do consumo mensal</h3>
                <p className="text-sm text-ink-500">Acompanhe kWh e valor R$ ao longo do tempo</p>
              </div>
            </div>
          </div>
          {grafData.length === 0 ? (
            <EmptyState
              icon="📊"
              title="Sem registros ainda"
              desc="Adicione pelo menos 2 meses para ver o gráfico de evolução."
            />
          ) : (
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <LineChart data={grafData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="kwhGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16a34a" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#dcfce7" vertical={false} />
                  <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={{ stroke: '#dcfce7' }} />
                  <YAxis yAxisId="kwh" stroke="#16a34a" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="val" orientation="right" stroke="#0f4c75" fontSize={12} tickLine={false} axisLine={false} />
                  <RTooltip content={<RechartsTooltip formatter={(v, name) => name === 'kWh' ? `${fmtNum(v, 0)} kWh` : fmtMoeda(v)} />} />
                  <Legend wrapperStyle={{ fontSize: 13, fontWeight: 600 }} iconType="circle" />
                  <Line yAxisId="kwh" type="monotone" dataKey="kWh" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a', r: 5 }} activeDot={{ r: 7 }} />
                  <Line yAxisId="val" type="monotone" dataKey="Valor" stroke="#0f4c75" strokeWidth={3} dot={{ fill: '#0f4c75', r: 5 }} activeDot={{ r: 7 }} strokeDasharray="6 3" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* TABELA */}
      <Card className="mt-6 p-0 overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-forestSoft">
          <div className="flex items-center gap-3">
            <IconBubble emoji="📒" size={44} />
            <div>
              <h3 className="font-display font-bold text-xl text-forest">Histórico de registros</h3>
              <p className="text-sm text-ink-500">Cada linha calcula automaticamente a emissão de CO₂.</p>
            </div>
          </div>
        </div>
        {consumo.length === 0 ? (
          <EmptyState icon="🗂️" title="Nenhum mês registrado" desc="Comece adicionando seu mês atual no formulário ao lado." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink-400 eyebrow border-b border-forestSoft bg-mist/50">
                  <th className="px-6 py-3">Mês</th>
                  <th className="px-6 py-3 text-right">kWh</th>
                  <th className="px-6 py-3 text-right">Valor</th>
                  <th className="px-6 py-3 text-right">CO₂ (kg)</th>
                  <th className="px-6 py-3 text-right">Tarifa</th>
                  <th className="px-6 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {consumo.map((r, i) => {
                  const last = i === consumo.length - 1;
                  const co2 = r.kwh * FATOR_CO2;
                  const tarifa = r.valor / r.kwh;
                  return (
                    <tr key={r.id} className={cn('border-b border-forestSoft/60 last:border-0 hover:bg-mist/40', last && 'bg-leafSoft/30')}>
                      <td className="px-6 py-4 font-semibold text-forest">
                        {MESES_FULL[r.mes]} {r.ano}
                        {last && <Badge color="success" size="sm" className="ml-2">recente</Badge>}
                      </td>
                      <td className="px-6 py-4 text-right tabular-nums font-semibold">{fmtNum(r.kwh, 0)}</td>
                      <td className="px-6 py-4 text-right tabular-nums">{fmtMoeda(r.valor)}</td>
                      <td className="px-6 py-4 text-right tabular-nums text-orange-700 font-semibold">{fmtNum(co2, 1)}</td>
                      <td className="px-6 py-4 text-right tabular-nums text-ink-400">{fmtMoeda(tarifa)}/kWh</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => deletar(r.id)} className="w-9 h-9 rounded-lg text-danger-500 hover:bg-red-50 inline-flex items-center justify-center" title="Remover">
                          <i className="ri-delete-bin-line" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* META + SIMULADOR */}
      <div className="grid lg:grid-cols-[1.3fr,1fr] gap-6 mt-6">
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <IconBubble emoji="🎯" size={44} bg="#dbeafe" color="#0f4c75" />
            <div>
              <h3 className="font-display font-bold text-xl text-forest">Minha meta de redução</h3>
              <p className="text-sm text-ink-500">Defina quanto quer reduzir do seu consumo inicial.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-display font-bold text-5xl text-leaf">{meta}%</span>
            <div className="flex-1">
              <input
                type="range" min="5" max="50" step="5" value={meta}
                onChange={e => setDados('meta', +e.target.value)}
                className="cc-range w-full"
              />
              <div className="flex justify-between text-[11px] text-ink-400 font-semibold mt-1.5">
                <span>5%</span><span>20%</span><span>35%</span><span>50%</span>
              </div>
            </div>
          </div>
          {consumo.length === 0 ? (
            <div className="text-sm text-ink-500 bg-mist rounded-xl px-4 py-3 border border-forestSoft">
              💡 Registre pelo menos um mês para ver seu progresso real.
            </div>
          ) : (
            <>
              <div className="mb-3 text-sm">
                <strong className="text-forest">Você precisa reduzir {fmtNum(reducaoNecessaria, 0)} kWh</strong> para atingir sua meta.
              </div>
              <Progress value={progressoMeta} color="#16a34a" height={14} />
              <div className="mt-2 flex items-center justify-between text-xs text-ink-500 font-semibold">
                <span>Base: {fmtNum(baseKwh, 0)} kWh</span>
                <span>Hoje: {fmtNum(atualKwh, 0)} kWh</span>
                <span>Alvo: {fmtNum(alvoKwh, 0)} kWh</span>
              </div>
            </>
          )}
        </Card>

        <Card className="leaf-grad text-white border-leaf">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl">💰</div>
            <div>
              <div className="eyebrow text-white/80">Simulador de economia</div>
              <h3 className="font-display font-bold text-xl">Se atingir sua meta…</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-5">
            <div>
              <div className="text-xs text-white/75 font-semibold">por mês</div>
              <div className="font-display font-bold text-3xl mt-1">{fmtMoeda(economiaMensal)}</div>
            </div>
            <div>
              <div className="text-xs text-white/75 font-semibold">por ano</div>
              <div className="font-display font-bold text-3xl mt-1">{fmtMoeda(economiaAnual)}</div>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-white/20 text-sm text-white/85 leading-relaxed">
            Em 12 meses, isso equivale a <strong>{fmtNum(economiaAnual / 1000, 1)} mil reais</strong> de volta no seu bolso — só ajustando hábitos de consumo.
          </div>
        </Card>
      </div>
    </div>
  );
}

window.PageConsumo = PageConsumo;
