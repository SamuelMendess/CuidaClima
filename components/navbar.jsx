// ─────────────────────────────────────────────────────────
// CuidaClima — Navbar (fixa, com underline da aba ativa + drawer mobile)
// ─────────────────────────────────────────────────────────

const NAV_LINKS = [
  { id: 'home',        label: 'Início',       icon: 'home-line' },
  { id: 'consumo',     label: 'Meu Consumo',  icon: 'line-chart-line' },
  { id: 'calculadora', label: 'Calculadora',  icon: 'calculator-line' },
  { id: 'alertas',     label: 'Alertas',      icon: 'alarm-warning-line' },
  { id: 'dicas',       label: 'Dicas',        icon: 'lightbulb-flash-line' },
  { id: 'relatorio',   label: 'Relatório',    icon: 'file-chart-line' },
];

function Navbar({ route, navigate }) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => { setOpen(false); }, [route]);

  return (
    <>
      <header className="no-print sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-forestSoft">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center gap-4">
          {/* Logo */}
          <button onClick={() => navigate('home')} className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl leaf-grad flex items-center justify-center shadow-[0_8px_20px_rgba(22,163,74,0.25)] group-hover:scale-105 transition-transform">
              <i className="ri-plant-fill text-white text-xl" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-display font-bold text-xl text-forest leading-none">CuidaClima</span>
              <span className="eyebrow text-leaf mt-1 leading-none">ODS 13 · Ação Climática</span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto">
            {NAV_LINKS.map(link => {
              const active = route === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  className={cn(
                    'relative h-11 px-4 rounded-xl flex items-center gap-2 text-[14px] font-semibold transition-all',
                    active ? 'text-leaf bg-leafSoft' : 'text-ink-500 hover:text-forest hover:bg-mist'
                  )}
                >
                  <i className={`ri-${link.icon} text-[1.05rem]`} />
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-leaf" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            className="lg:hidden ml-auto w-11 h-11 rounded-xl border border-forestSoft text-forest flex items-center justify-center hover:bg-mist"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
          >
            <i className="ri-menu-line text-xl" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && <div className="fixed inset-0 bg-black/40 z-50 lg:hidden no-print" onClick={() => setOpen(false)} />}
      <aside className={cn('drawer fixed top-0 left-0 bottom-0 w-72 bg-white z-50 lg:hidden shadow-2xl no-print', open && 'open')}>
        <div className="h-[72px] px-5 flex items-center justify-between border-b border-forestSoft">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl leaf-grad flex items-center justify-center">
              <i className="ri-plant-fill text-white" />
            </div>
            <span className="font-display font-bold text-forest">CuidaClima</span>
          </div>
          <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-lg hover:bg-mist text-ink-500"><i className="ri-close-line text-xl" /></button>
        </div>
        <nav className="p-3 flex flex-col gap-1">
          {NAV_LINKS.map(link => {
            const active = route === link.id;
            return (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={cn(
                  'h-12 px-4 rounded-xl flex items-center gap-3 text-[15px] font-semibold transition-colors text-left',
                  active ? 'bg-leaf text-white shadow-[0_8px_20px_rgba(22,163,74,0.25)]' : 'text-ink-700 hover:bg-mist'
                )}
              >
                <i className={`ri-${link.icon} text-lg`} />
                {link.label}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-forestSoft text-xs text-ink-400 leading-relaxed">
          <div className="eyebrow text-leaf mb-1">ODS 13</div>
          Projeto de Extensão · ADS<br />Universidade Cruzeiro do Sul
        </div>
      </aside>
    </>
  );
}

window.Navbar = Navbar;
