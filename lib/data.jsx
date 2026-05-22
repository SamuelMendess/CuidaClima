// ─────────────────────────────────────────────────────────
// CuidaClima — Domain data (constants, lists, helpers)
// Fontes: ANEEL, ONS, EPE, PROCEL, INPE
// ─────────────────────────────────────────────────────────

// Tarifa média ANEEL (R$/kWh) e fator de emissão ONS Brasil (kg CO₂/kWh)
const TARIFA_KWH = 0.75;
const FATOR_CO2 = 0.0817;
const MEDIA_NACIONAL_KWH = 165; // ANEEL — média residencial
// 1 árvore absorve ~22 kg CO₂/ano = ~1.83 kg/mês
const CO2_POR_ARVORE_MES = 1.83;
const KM_CARRO_POR_KG_CO2 = 5.4; // ~0.185 kg CO₂/km carro popular

const APARELHOS = [
  { id: 'ar',       nome: 'Ar-condicionado split', emoji: '🌡️', watts: 1400, horas: 6, continuo: false },
  { id: 'chuveiro', nome: 'Chuveiro elétrico',     emoji: '🚿', watts: 5500, horas: 0.5, continuo: false },
  { id: 'geladeira',nome: 'Geladeira frost-free',  emoji: '❄️', watts: 150,  horas: 24, continuo: true,  kwhMes: 108 },
  { id: 'tv',       nome: 'TV LED 42"',            emoji: '📺', watts: 80,   horas: 5, continuo: false },
  { id: 'pc',       nome: 'Computador + monitor',  emoji: '💻', watts: 200,  horas: 6, continuo: false },
  { id: 'carregador',nome:'Carregador de celular', emoji: '📱', watts: 10,   horas: 3, continuo: false },
  { id: 'led',      nome: 'Iluminação LED sala',   emoji: '💡', watts: 40,   horas: 6, continuo: false },
  { id: 'lavadora', nome: 'Máquina de lavar',      emoji: '🫧', watts: 500,  horas: 1, continuo: false },
  { id: 'wifi',     nome: 'Roteador Wi-Fi',        emoji: '📡', watts: 10,   horas: 24, continuo: false },
  { id: 'micro',    nome: 'Micro-ondas',           emoji: '🍳', watts: 1200, horas: 0.3, continuo: false },
  { id: 'ferro',    nome: 'Ferro de passar',       emoji: '🔥', watts: 1000, horas: 0.3, continuo: false },
  { id: 'game',     nome: 'Videogame',             emoji: '🎮', watts: 150,  horas: 2, continuo: false },
];

// Calcula kWh/mês para um aparelho dado watts, horas/dia
function calcKwhMes(aparelho) {
  if (aparelho.continuo && aparelho.kwhMes) return aparelho.kwhMes;
  return (aparelho.watts * aparelho.horas * 30) / 1000;
}

const NIVEIS = [
  { id: 'critico',     label: 'Crítico',      emoji: '🔴', min: 300,  max: Infinity, cor: '#dc2626', corBg: '#fef2f2', corBorder: '#fecaca',
    msg: 'Seu consumo está muito acima da média. É urgente revisar hábitos — você está contribuindo significativamente para emissões evitáveis.' },
  { id: 'alto',        label: 'Alto',         emoji: '🟠', min: 200,  max: 300,      cor: '#ea580c', corBg: '#fff7ed', corBorder: '#fed7aa',
    msg: 'Acima da média nacional. Pequenas mudanças (chuveiro, ar-condicionado, standby) já trazem grande impacto.' },
  { id: 'moderado',    label: 'Moderado',     emoji: '🟡', min: 130,  max: 200,      cor: '#f59e0b', corBg: '#fffbeb', corBorder: '#fde68a',
    msg: 'Próximo da média brasileira. Você está no caminho — vamos descer mais um patamar?' },
  { id: 'consciente',  label: 'Consciente',   emoji: '🟢', min: 80,   max: 130,      cor: '#16a34a', corBg: '#f0fdf4', corBorder: '#bbf7d0',
    msg: 'Excelente! Seu consumo está abaixo da média nacional. Continue assim e ajude a inspirar quem está perto.' },
  { id: 'sustentavel', label: 'Sustentável',  emoji: '🌟', min: 0,    max: 80,       cor: '#15803d', corBg: '#dcfce7', corBorder: '#86efac',
    msg: 'Referência. Seu padrão é compatível com um futuro de 1.5°C. Você prova que dá pra viver bem consumindo pouco.' },
];

function nivelPorKwh(kwh) {
  return NIVEIS.find(n => kwh >= n.min && kwh < n.max) || NIVEIS[NIVEIS.length - 1];
}

const MESES = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
];
const MESES_FULL = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro',
];

const DICAS = [
  // ENERGIA
  { id: 1, cat: 'energia', icone: '💡', titulo: 'Troque para lâmpadas LED', desc: 'LED consome até 80% menos que incandescente e dura 25× mais. A iluminação representa cerca de 14% da conta.', impacto: 'Economia de até 80% em iluminação' },
  { id: 2, cat: 'energia', icone: '🚿', titulo: 'Desligue o chuveiro ao se ensaboar', desc: 'O chuveiro elétrico é o vilão #1 da conta. Cada minuto a menos é dinheiro e CO₂ economizados.', impacto: 'Reduz 30% do consumo do chuveiro' },
  { id: 3, cat: 'energia', icone: '🌡️', titulo: 'Ar-condicionado a 23°C', desc: 'Temperatura ideal para conforto e consumo. Cada grau abaixo aumenta o gasto em 8%.', impacto: '8% por grau acima' },
  { id: 4, cat: 'energia', icone: '🔌', titulo: 'Desligue da tomada (não só no controle)', desc: 'Aparelhos em standby consomem energia "fantasma" — TVs, micro-ondas e carregadores somam até 12% da conta.', impacto: 'Até 12% de standby evitado' },
  { id: 5, cat: 'energia', icone: '🫧', titulo: 'Máquina de lavar cheia + modo eco', desc: 'Lavar com a carga cheia e em água fria reduz drasticamente energia e água por peça lavada.', impacto: 'Economia de até R$20/mês' },
  // ÁGUA
  { id: 6, cat: 'agua', icone: '⏱️', titulo: 'Banhos de até 5 minutos', desc: 'Um banho de 15 min usa 135L; de 5 min, apenas 45L. Em um ano: 32 mil litros de diferença.', impacto: 'Economiza 90L por banho' },
  { id: 7, cat: 'agua', icone: '🌱', titulo: 'Água do ar-condicionado para plantas', desc: 'A condensação do split é água destilada — ideal para regar plantas em vasos.', impacto: '~2-5L/dia reaproveitados' },
  { id: 8, cat: 'agua', icone: '🔧', titulo: 'Conserte vazamentos', desc: 'Uma torneira pingando perde 46 litros por dia. Em um mês: 1.380 litros pelo ralo.', impacto: '46L/dia recuperados por torneira' },
  { id: 9, cat: 'agua', icone: '🪴', titulo: 'Use regador, não mangueira', desc: 'Regar com mangueira gasta 10× mais água do que com regador, sem benefício para a planta.', impacto: '90% menos água no jardim' },
  // RESÍDUOS
  { id: 10, cat: 'residuos', icone: '♻️', titulo: 'Separe o lixo para reciclagem', desc: 'O lixo em aterros emite metano — gás 28× mais potente que CO₂. Reciclar reduz emissões direto na fonte.', impacto: 'Reduz emissão de metano' },
  { id: 11, cat: 'residuos', icone: '🪱', titulo: 'Faça compostagem orgânica', desc: '50% do lixo doméstico é orgânico. Compostar gera adubo e tira material do aterro.', impacto: '50% menos lixo no aterro' },
  { id: 12, cat: 'residuos', icone: '🛍️', titulo: 'Evite descartáveis plásticos', desc: 'Sacola retornável, garrafa de água e canudo de inox eliminam centenas de itens descartáveis/ano.', impacto: '~500 itens/ano evitados' },
  // TRANSPORTE
  { id: 13, cat: 'transporte', icone: '🚶', titulo: 'Caminhe ou pedale trajetos curtos', desc: 'Trajetos abaixo de 3km de carro emitem mais por km (motor frio). Bike ou caminhada zera a emissão.', impacto: 'Zero emissão direta' },
  { id: 14, cat: 'transporte', icone: '🚗', titulo: 'Caronas compartilhadas', desc: 'Quatro pessoas num carro emitem 4× menos por pessoa. Combine trajetos com colegas e vizinhos.', impacto: '50-75% menos CO₂ per capita' },
  { id: 15, cat: 'transporte', icone: '🔧', titulo: 'Manutenção do carro em dia', desc: 'Pneus calibrados, óleo trocado e velas em ordem reduzem consumo de combustível em até 15%.', impacto: 'Até 15% menos combustível' },
  // CONSUMO
  { id: 16, cat: 'consumo', icone: '🥬', titulo: 'Compre local e sazonal', desc: 'Alimentos da estação e da região viajam menos, exigem menos refrigeração e emitem muito menos CO₂.', impacto: '-40% na pegada da comida' },
  { id: 17, cat: 'consumo', icone: '🛠️', titulo: 'Conserte antes de descartar', desc: 'Cada eletrodoméstico tem alta "mochila ecológica" (energia/material para fabricar). Consertar prolonga e amortiza essa pegada.', impacto: 'Evita nova fabricação' },
];

const CATEGORIAS = [
  { id: 'todas',      label: 'Todas',         emoji: '✨', cor: '#1a4731' },
  { id: 'energia',    label: 'Energia',       emoji: '⚡', cor: '#16a34a' },
  { id: 'agua',       label: 'Água',          emoji: '💧', cor: '#0f4c75' },
  { id: 'residuos',   label: 'Resíduos',      emoji: '♻️', cor: '#15803d' },
  { id: 'transporte', label: 'Transporte',    emoji: '🚗', cor: '#f59e0b' },
  { id: 'consumo',    label: 'Consumo',       emoji: '🛒', cor: '#ea580c' },
];

const SABIA_QUE = [
  { titulo: 'Chuveiro: 24% da conta', desc: 'O chuveiro elétrico representa 24% da conta de luz média do brasileiro (PROCEL/Eletrobras).' },
  { titulo: 'Geladeira velha consome 3×', desc: 'Uma geladeira anterior a 2010 pode consumir até 3× mais que uma atual com selo A do PROCEL.' },
  { titulo: 'Brasil 100% renovável', desc: 'O Brasil tem potencial para gerar 100% da sua eletricidade com fontes renováveis até 2050 (EPE).' },
  { titulo: 'Matriz já é limpa', desc: 'Cerca de 83% da matriz elétrica brasileira já vem de fontes renováveis — um dos índices mais altos do mundo.' },
  { titulo: 'Standby invisível', desc: 'Até 12% da conta de luz residencial vai embora em aparelhos no modo standby — TV, micro-ondas, carregadores.' },
  { titulo: 'Solar caseiro paga em 5 anos', desc: 'O retorno médio de um sistema fotovoltaico residencial no Brasil é de 4 a 7 anos, com vida útil de 25+ anos.' },
];

const ALERTAS_CARDS = [
  { id: 'aquecimento',    nivel: 'CRÍTICO',     cor: '#dc2626', icone: '🌡️', titulo: 'Aquecimento Global', dado: '+1.2°C',
    desc: 'Acima do nível pré-industrial. Os últimos 10 anos foram os mais quentes da história registrada.' },
  { id: 'mar',            nivel: 'ALTO',        cor: '#ea580c', icone: '🌊', titulo: 'Nível do Mar', dado: '+3.7mm/ano',
    desc: 'Cidades costeiras brasileiras como Recife e Santos estão em risco crescente nas próximas décadas.' },
  { id: 'extremos',       nivel: 'ALTO',        cor: '#ea580c', icone: '🔥', titulo: 'Eventos Extremos no Brasil', dado: '+40%',
    desc: 'O Brasil registrou aumento de 40% em eventos climáticos extremos entre 2010 e 2024 (INPE).' },
  { id: 'amazonia',       nivel: 'MODERADO',    cor: '#f59e0b', icone: '🌳', titulo: 'Desmatamento e CO₂', dado: '2,4 bi t',
    desc: 'O desmatamento da Amazônia emitiu 2,4 bilhões de toneladas de CO₂ em 2023 — 5× as emissões de todos os carros do Brasil.' },
  { id: 'agua',           nivel: 'MODERADO',    cor: '#f59e0b', icone: '💧', titulo: 'Escassez Hídrica', dado: '14%',
    desc: '14% dos municípios brasileiros enfrentam situação crítica de abastecimento de água (ANA, 2024).' },
  { id: 'energia',        nivel: 'INFORMATIVO', cor: '#0f4c75', icone: '⚡', titulo: 'Energia e Clima', dado: '10%',
    desc: 'O setor elétrico residencial é responsável por 10% das emissões de CO₂ do Brasil. Cada kWh economizado conta.' },
];

const TIMELINE = [
  { ano: '2030', titulo: 'Eventos climáticos 2× mais frequentes', desc: 'Brasil enfrenta o dobro de enchentes, secas severas e ondas de calor — o "novo normal" começa a custar caro.', cor: '#f59e0b' },
  { ano: '2040', titulo: 'Seca severa no Nordeste', desc: '30% do Nordeste brasileiro com colapso hídrico recorrente. Agricultura familiar inviabilizada em vastas regiões.', cor: '#ea580c' },
  { ano: '2050', titulo: 'Migração climática costeira', desc: 'Cidades como Recife, Belém e Santos iniciam processos formais de retirada de populações em áreas inundáveis.', cor: '#dc2626' },
  { ano: '2080', titulo: 'Amazônia em ponto de não retorno', desc: 'Combinação de desmatamento e seca leva a floresta a um ciclo irreversível de savanização.', cor: '#b91c1c' },
  { ano: '2100', titulo: 'Temperatura global +3°C', desc: 'Cenário sem precedentes em 3 milhões de anos. Eventos climáticos extremos tornam-se a regra, não a exceção.', cor: '#7f1d1d' },
];

// localStorage helpers
const LS = {
  get(k, fallback) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  },
};

const KEYS = {
  consumo: 'cuidaclima_consumo',
  meta:    'cuidaclima_meta',
  aparelhos:'cuidaclima_aparelhos',
  dicas:   'cuidaclima_dicas',
  nome:    'cuidaclima_nome',
};

// Formatters
const fmtMoeda = (n) => 'R$ ' + (Number(n) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtNum   = (n, d = 1) => (Number(n) || 0).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtInt   = (n) => Math.round(Number(n) || 0).toLocaleString('pt-BR');

Object.assign(window, {
  TARIFA_KWH, FATOR_CO2, MEDIA_NACIONAL_KWH, CO2_POR_ARVORE_MES, KM_CARRO_POR_KG_CO2,
  APARELHOS, calcKwhMes, NIVEIS, nivelPorKwh,
  MESES, MESES_FULL, DICAS, CATEGORIAS, SABIA_QUE, ALERTAS_CARDS, TIMELINE,
  LS, KEYS, fmtMoeda, fmtNum, fmtInt,
});
