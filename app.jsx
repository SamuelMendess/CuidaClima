// ─────────────────────────────────────────────────────────
// CuidaClima — App root
// ─────────────────────────────────────────────────────────

function App() {
  // Persisted state
  const [consumo, setConsumo]   = React.useState(() => LS.get(KEYS.consumo, []));
  const [meta, setMeta]         = React.useState(() => LS.get(KEYS.meta, 20));
  const [aparelhos, setAparelhos] = React.useState(() => LS.get(KEYS.aparelhos, {}));
  const [dicas, setDicas]       = React.useState(() => LS.get(KEYS.dicas, []));
  const [nome, setNome]         = React.useState(() => LS.get(KEYS.nome, ''));

  // Route
  const getRoute = () => {
    const h = window.location.hash.replace('#', '') || 'home';
    const valid = ['home', 'consumo', 'calculadora', 'alertas', 'dicas', 'relatorio'];
    return valid.includes(h) ? h : 'home';
  };
  const [route, setRoute] = React.useState(getRoute());

  React.useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (r) => {
    window.location.hash = r;
    setRoute(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calcula totais da calculadora (para uso na Home)
  const calculo = React.useMemo(() => {
    const totalKwh = APARELHOS.reduce((sum, ap) => {
      const st = aparelhos[ap.id];
      if (!st?.ativo) return sum;
      return sum + calcKwhMes({ ...ap, horas: st.horas ?? ap.horas });
    }, 0);
    return {
      totalKwh,
      custo: totalKwh * TARIFA_KWH,
      co2: totalKwh * FATOR_CO2,
    };
  }, [aparelhos]);

  // Unified state object
  const dados = { consumo, meta, aparelhos, dicas, nome, calculo };

  // Setter wrapper that also persists
  const setDados = (key, value) => {
    const map = {
      consumo: [setConsumo, KEYS.consumo],
      meta:    [setMeta,    KEYS.meta],
      aparelhos: [setAparelhos, KEYS.aparelhos],
      dicas:   [setDicas,   KEYS.dicas],
      nome:    [setNome,    KEYS.nome],
    };
    const entry = map[key];
    if (!entry) return;
    const [setter, lsKey] = entry;
    setter(value);
    LS.set(lsKey, value);
  };

  // Render page
  let Page = null;
  switch (route) {
    case 'home':        Page = <PageHome navigate={navigate} dados={dados} />; break;
    case 'consumo':     Page = <PageConsumo dados={dados} setDados={setDados} />; break;
    case 'calculadora': Page = <PageCalculadora dados={dados} setDados={setDados} />; break;
    case 'alertas':     Page = <PageAlertas dados={dados} navigate={navigate} />; break;
    case 'dicas':       Page = <PageDicas dados={dados} setDados={setDados} />; break;
    case 'relatorio':   Page = <PageRelatorio dados={dados} setDados={setDados} navigate={navigate} />; break;
    default:            Page = <PageHome navigate={navigate} dados={dados} />;
  }

  return (
    <>
      <Navbar route={route} navigate={navigate} />
      <main key={route}>{Page}</main>
      <ToastHost />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
