// ─────────────────────────────────────────────────────────
// CuidaClima — Página: Dicas práticas
// ─────────────────────────────────────────────────────────

function PageDicas({ dados, setDados }) {
  const aplicadas = dados.dicas;
  const [cat, setCat] = React.useState('todas');

  const filtradas = cat === 'todas' ? DICAS : DICAS.filter(d => d.cat === cat);
  const totalAplicadas = aplicadas.length;
  const pct = Math.round((totalAplicadas / DICAS.length) * 100);

  const toggle = (id) => {
    const next = aplicadas.includes(id) ? aplicadas.filter(x => x !== id) : [...aplicadas, id];
    setDados('dicas', next);
    if (!aplicadas.includes(id)) toast('Dica marcada! 🌿');
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-5 lg:px-8 py-10">
      {/* HEADER + PROGRESSO */}
      <div className="grid lg:grid-cols-[1.4fr,1fr] gap-6 items-center mb-10">
        <SectionHeading
          eyebrow="Pequenas ações, grande impacto"
          title="Dicas práticas para um consumo consciente"
          subtitle="17 ações que você pode começar hoje. Marque o que já faz e acompanhe seu progresso."
        />
        <Card className="leaf-grad text-white border-leaf">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl">
              {totalAplicadas === DICAS.length ? '🏆' : '🎉'}
            </div>
            <div className="flex-1">
              <div className="eyebrow text-white/80">Progresso</div>
              <div className="font-display font-bold text-2xl">
                {totalAplicadas} de {DICAS.length} dicas aplicadas
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={pct} color="#fff" bg="rgba(255,255,255,0.25)" height={10} />
            <div className="mt-2 flex items-center justify-between text-xs font-bold text-white/85">
              <span>{pct}% completo</span>
              <span>{DICAS.length - totalAplicadas} para zerar a lista</span>
            </div>
          </div>
        </Card>
      </div>

      {/* FILTROS */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 -mx-1 px-1">
        {CATEGORIAS.map(c => {
          const ativo = cat === c.id;
          const count = c.id === 'todas' ? DICAS.length : DICAS.filter(d => d.cat === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                'h-10 px-4 rounded-full font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap transition-all',
                ativo
                  ? 'bg-forest text-white shadow-[0_8px_20px_rgba(26,71,49,0.25)]'
                  : 'bg-white border border-forestSoft text-ink-700 hover:bg-mist hover:border-leaf/40'
              )}
            >
              <span>{c.emoji}</span>
              <span>{c.label}</span>
              <span className={cn('text-[11px] px-1.5 py-0.5 rounded-full font-bold', ativo ? 'bg-white/20' : 'bg-forestSoft text-ink-500')}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* GRID DE DICAS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtradas.map(d => {
          const aplicada = aplicadas.includes(d.id);
          const catInfo = CATEGORIAS.find(c => c.id === d.cat);
          return (
            <div
              key={d.id}
              className={cn('cc-card !p-6 flex flex-col gap-3', aplicada && 'cc-applied')}
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                     style={{ background: aplicada ? '#bbf7d0' : '#dcfce7' }}>{d.icone}</div>
                {aplicada && <Badge color="success" size="sm" dot="bg-white">Aplicada</Badge>}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: catInfo?.cor }}>
                  {catInfo?.emoji} {catInfo?.label}
                </div>
                <h4 className="font-bold text-forest text-[17px] leading-tight">{d.titulo}</h4>
              </div>
              <p className="text-sm text-ink-500 leading-relaxed flex-1">{d.desc}</p>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-dashed border-forestSoft">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leaf">
                  <i className="ri-arrow-up-line" /> {d.impacto}
                </span>
                <button
                  onClick={() => toggle(d.id)}
                  className={cn(
                    'h-9 px-3 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-1.5',
                    aplicada
                      ? 'bg-leaf text-white hover:bg-[#15803d]'
                      : 'bg-white border border-forestSoft text-forest hover:bg-leafSoft'
                  )}
                >
                  <i className={cn('ri-checkbox-circle-line text-base', aplicada && 'ri-checkbox-circle-fill')} />
                  {aplicada ? 'Já faço' : 'Já faço isso'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* SABIA QUE */}
      <div className="mt-16">
        <SectionHeading
          eyebrow="Curiosidades"
          title="Sabia que?"
          subtitle="Dados que mudam a perspectiva sobre energia, clima e o que está ao nosso alcance."
        />
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SABIA_QUE.map((s, i) => (
            <div key={i} className="rounded-2xl p-6 border border-cyan-200 info-grad relative overflow-hidden">
              <div className="absolute top-3 right-3 text-cyan-200 text-6xl font-display font-bold leading-none opacity-50">?</div>
              <div className="relative">
                <div className="eyebrow text-teal-700">Sabia que?</div>
                <h4 className="font-display font-bold text-lg text-forest mt-2 leading-tight">{s.titulo}</h4>
                <p className="mt-2 text-sm text-ink-700 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.PageDicas = PageDicas;
