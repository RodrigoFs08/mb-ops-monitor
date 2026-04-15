import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #07080b; --s1: #0e1018; --s2: #141720; --s3: #1c2030; --border: #232840;
    --accent: #ff8c42; --accent2: #4b8dff; --warn: #ffb84f; --danger: #ff4f6a;
    --text: #e8eaf2; --muted: #6b7190;
    --mono: 'JetBrains Mono', monospace; --sans: 'Syne', sans-serif;
  }
  body { background: var(--bg); color: var(--text); font-family: var(--sans); min-height: 100vh; }
  .app { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar { width: 300px; min-width: 300px; background: var(--s1); border-right: 1px solid var(--border); display: flex; flex-direction: column; overflow: hidden; }
  .sidebar-header { padding: 20px 20px 16px; border-bottom: 1px solid var(--border); }
  .sidebar-header-top { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
  .hd { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
  .sidebar-title { font-size: 11px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; color: var(--muted); }
  .sidebar-sub { font-family: var(--mono); font-size: 10px; color: var(--border); margin-top: 2px; }
  .sidebar-count { margin-left: auto; font-family: var(--mono); font-size: 10px; background: rgba(255,140,66,.08); color: var(--accent); border: 1px solid rgba(255,140,66,.15); padding: 2px 8px; border-radius: 4px; }

  .process-list { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .process-list::-webkit-scrollbar { width: 3px; }
  .process-list::-webkit-scrollbar-track { background: transparent; }
  .process-list::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .proc-card { background: var(--s2); border: 1px solid var(--border); border-radius: 10px; padding: 14px; cursor: pointer; transition: all .18s; position: relative; overflow: hidden; }
  .proc-card::before { content:''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; border-radius: 3px 0 0 3px; transition: background .2s; }
  .proc-card.status-pending::before { background: var(--muted); }
  .proc-card.status-generating::before { background: var(--accent2); }
  .proc-card.status-awaiting::before { background: var(--warn); }
  .proc-card.status-done::before { background: var(--accent); }
  .proc-card:hover { border-color: rgba(255,140,66,.2); transform: translateX(2px); }
  .proc-card.active { border-color: rgba(255,140,66,.35); background: var(--s3); }

  .proc-card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 8px; }
  .proc-ref { font-family: var(--mono); font-size: 10px; color: var(--muted); }
  .proc-badge { font-family: var(--mono); font-size: 9px; padding: 2px 7px; border-radius: 20px; font-weight: 500; white-space: nowrap; }
  .badge-pending { background: rgba(107,113,144,.12); color: var(--muted); border: 1px solid var(--border); }
  .badge-generating { background: rgba(75,141,255,.12); color: var(--accent2); border: 1px solid rgba(75,141,255,.2); }
  .badge-awaiting { background: rgba(255,184,79,.12); color: var(--warn); border: 1px solid rgba(255,184,79,.2); }
  .badge-done { background: rgba(255,140,66,.1); color: var(--accent); border: 1px solid rgba(255,140,66,.2); }

  .proc-name { font-size: 12px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
  .proc-meta { font-family: var(--mono); font-size: 10px; color: var(--muted); display: flex; gap: 10px; flex-wrap: wrap; }
  .proc-amount { font-family: var(--mono); font-size: 11px; color: var(--accent); margin-top: 6px; font-weight: 500; }

  /* MAIN */
  .main { flex: 1; overflow-y: auto; display: flex; flex-direction: column; }
  .main::-webkit-scrollbar { width: 3px; }
  .main::-webkit-scrollbar-track { background: transparent; }
  .main::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .main-inner { padding: 28px; max-width: 900px; width: 100%; }

  .main-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; padding-bottom: 20px; border-bottom: 1px solid var(--border); }
  .main-header-info { flex: 1; }
  .main-header-ref { font-family: var(--mono); font-size: 10px; color: var(--muted); margin-bottom: 4px; }
  .main-header-title { font-size: 18px; font-weight: 800; color: var(--text); }
  .main-header-meta { font-family: var(--mono); font-size: 11px; color: var(--muted); margin-top: 4px; }

  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px; }
  .card { background: var(--s1); border: 1px solid var(--border); border-radius: 12px; padding: 22px; }
  .card-label { font-family: var(--mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
  .card-label::after { content:''; flex:1; height:1px; background: var(--border); }

  .field { margin-bottom: 12px; }
  .field label { font-family: var(--mono); font-size: 10px; color: var(--muted); display: block; margin-bottom: 5px; letter-spacing: .08em; }
  .field input, .field textarea { width: 100%; background: var(--s2); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-family: var(--mono); font-size: 12px; padding: 9px 13px; outline: none; transition: border-color .2s; resize: none; }
  .field input:focus, .field textarea:focus { border-color: rgba(255,140,66,.3); }

  .ai-box { background: var(--s2); border: 1px solid rgba(75,141,255,.2); border-radius: 8px; padding: 14px; font-family: var(--mono); font-size: 12px; line-height: 1.7; color: var(--text); min-height: 190px; position: relative; white-space: pre-wrap; }
  .ai-badge { position: absolute; top: 9px; right: 9px; font-size: 9px; background: rgba(75,141,255,.12); color: var(--accent2); border: 1px solid rgba(75,141,255,.2); padding: 2px 7px; border-radius: 4px; letter-spacing: .1em; }
  .cursor { display: inline-block; width: 2px; height: 13px; background: var(--accent2); margin-left: 2px; animation: blink .8s infinite; vertical-align: middle; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .btn-row { display: flex; gap: 10px; margin-top: 14px; }
  .btn { font-family: var(--sans); font-size: 12px; font-weight: 600; letter-spacing: .04em; padding: 9px 18px; border-radius: 8px; border: none; cursor: pointer; transition: all .18s; display: flex; align-items: center; gap: 7px; }
  .btn:disabled { opacity: .35; cursor: not-allowed; }
  .btn-ghost { background: var(--s2); color: var(--muted); border: 1px solid var(--border); }
  .btn-ghost:not(:disabled):hover { border-color: var(--accent2); color: var(--text); }
  .btn-ai { background: rgba(75,141,255,.1); color: var(--accent2); border: 1px solid rgba(75,141,255,.2); width: 100%; justify-content: center; }
  .btn-ai:not(:disabled):hover { background: rgba(75,141,255,.18); }
  .btn-send { background: var(--accent); color: #07080b; flex:1; justify-content: center; font-weight: 800; }
  .btn-send:not(:disabled):hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 4px 18px rgba(255,140,66,.25); }

  .divider { display: flex; align-items: center; gap: 10px; margin: 22px 0 16px; }
  .divider span { font-family: var(--mono); font-size: 10px; color: var(--muted); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
  .divider::before, .divider::after { content:''; flex:1; height:1px; background: var(--border); }

  .monitor-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
  .mon { background: var(--s2); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
  .mon-label { font-family: var(--mono); font-size: 10px; color: var(--muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: .08em; }
  .mon-value { font-family: var(--mono); font-size: 20px; font-weight: 500; margin-bottom: 5px; }
  .mon-status { font-family: var(--mono); font-size: 11px; display: flex; align-items: center; gap: 6px; }
  .sdot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
  .sdot.active { background: var(--accent); animation: pulse 1.5s infinite; }
  .sdot.warn { background: var(--warn); animation: pulse 1.5s infinite; }
  .sdot.idle { background: var(--muted); }
  .pbar { height: 3px; background: var(--border); border-radius: 2px; margin-top: 8px; overflow: hidden; }
  .pfill { height: 100%; border-radius: 2px; transition: width .5s ease; }
  .pfill.green { background: linear-gradient(90deg, var(--accent), #e06010); }
  .pfill.warn { background: linear-gradient(90deg, var(--warn), #ff8c00); }
  .reply-box { background: var(--s3); border: 1px solid var(--border); border-radius: 8px; padding: 12px; margin-top: 8px; }
  .reply-box-hd { font-family: var(--mono); font-size: 10px; color: var(--muted); margin-bottom: 6px; display: flex; justify-content: space-between; }
  .reply-box-body { font-family: var(--mono); font-size: 11px; color: var(--text); line-height: 1.6; opacity: .85; }

  .timeline-card { background: var(--s1); border: 1px solid var(--border); border-radius: 12px; padding: 22px; }
  .tl { position: relative; padding-left: 26px; }
  .tl::before { content:''; position: absolute; left: 6px; top: 0; bottom: 0; width: 1px; background: linear-gradient(to bottom, var(--border), transparent); }
  .tl-item { position: relative; padding-bottom: 24px; animation: fsl .35s ease forwards; opacity: 0; }
  @keyframes fsl { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }
  .tl-item:last-child { padding-bottom: 0; }
  .tl-dot { position: absolute; left: -22px; top: 4px; width: 13px; height: 13px; border-radius: 50%; border: 2px solid; background: var(--bg); display: flex; align-items: center; justify-content: center; }
  .tl-dot.green { border-color: var(--accent); box-shadow: 0 0 7px rgba(255,140,66,.4); }
  .tl-dot.blue { border-color: var(--accent2); box-shadow: 0 0 7px rgba(75,141,255,.4); }
  .tl-dot.warn { border-color: var(--warn); animation: dotpulse 1.5s infinite; }
  @keyframes dotpulse { 0%,100%{box-shadow:0 0 3px rgba(255,184,79,.3)} 50%{box-shadow:0 0 14px rgba(255,184,79,.7)} }
  .tl-inner { width: 5px; height: 5px; border-radius: 50%; }
  .tl-dot.green .tl-inner { background: var(--accent); }
  .tl-dot.blue .tl-inner { background: var(--accent2); }
  .tl-dot.warn .tl-inner { background: var(--warn); }
  .tl-time { font-family: var(--mono); font-size: 10px; color: var(--muted); margin-bottom: 3px; }
  .tl-title { font-size: 12px; font-weight: 700; color: var(--text); margin-bottom: 3px; display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
  .tl-desc { font-family: var(--mono); font-size: 11px; color: var(--muted); line-height: 1.5; }
  .pill { font-family: var(--mono); font-size: 9px; padding: 2px 7px; border-radius: 20px; font-weight: 500; }
  .pill-green { background: rgba(255,140,66,.1); color: var(--accent); border: 1px solid rgba(255,140,66,.2); }
  .pill-blue { background: rgba(75,141,255,.1); color: var(--accent2); border: 1px solid rgba(75,141,255,.2); }
  .pill-warn { background: rgba(255,184,79,.1); color: var(--warn); border: 1px solid rgba(255,184,79,.2); }

  .overlay { position: fixed; inset: 0; background: rgba(7,8,11,.88); display: flex; align-items: center; justify-content: center; z-index: 100; backdrop-filter: blur(4px); animation: fi .2s ease; }
  @keyframes fi { from{opacity:0} to{opacity:1} }
  .modal { background: var(--s1); border: 1px solid var(--border); border-radius: 16px; padding: 30px; width: 460px; animation: su .3s ease; }
  @keyframes su { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
  .modal h2 { font-size: 15px; font-weight: 800; margin-bottom: 6px; }
  .modal p { font-family: var(--mono); font-size: 11px; color: var(--muted); margin-bottom: 18px; line-height: 1.55; }
  .modal-summary { background: var(--s2); border-radius: 8px; padding: 14px; border: 1px solid var(--border); font-family: var(--mono); font-size: 11px; line-height: 1.9; }
  .modal-actions { display: flex; gap: 10px; margin-top: 22px; }
  .btn-cancel { flex:1; background: var(--s2); color: var(--muted); border: 1px solid var(--border); justify-content: center; }
  .btn-confirm { flex:1; background: var(--accent); color: #07080b; justify-content: center; font-weight: 800; }
  .btn-confirm:hover { filter: brightness(1.1); }

  .empty-main { flex:1; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 12px; color: var(--muted); font-family: var(--mono); font-size: 12px; }
  .empty-main-icon { font-size: 36px; opacity: .25; }

  .tag-mb { font-family: var(--mono); font-size: 9px; color: var(--accent); background: rgba(255,140,66,.07); border: 1px solid rgba(255,140,66,.14); padding: 3px 9px; border-radius: 4px; }
`;

const PROCESSES = [
  {
    id: "liq-001",
    ref: "#MB-2024-0847",
    name: "Liquidação Token FIDC-001",
    counterparty: "Empresa ABC Ltda",
    email: "financeiro@empresaabc.com.br",
    amount: "R$ 125.000,00",
    type: "CRI",
    vencimento: "14/04/2026",
    bank: "BTG Pactual · Cc 47821-9",
    context: "Liquidação referente à emissão de CRI série 01. Prazo D+1 da data de liquidação na B3.",
  },
  {
    id: "liq-002",
    ref: "#MB-2024-1102",
    name: "Resgate Antecipado CRA",
    counterparty: "Agro Norte S.A.",
    email: "tesouraria@agronorte.com.br",
    amount: "R$ 340.000,00",
    type: "CRA",
    vencimento: "14/04/2026",
    bank: "Itaú BBA · Cc 00123-4",
    context: "Resgate antecipado solicitado pelo investidor. Valor corrigido pelo IPCA + 6% a.a. até data de resgate.",
  },
  {
    id: "liq-003",
    ref: "#MB-2024-1389",
    name: "Liquidação Debênture Série 2",
    counterparty: "Construtora Delta",
    email: "financas@delta.com.br",
    amount: "R$ 78.500,00",
    type: "DEB",
    vencimento: "15/04/2026",
    bank: "Bradesco · Cc 88291-0",
    context: "Pagamento de juros e amortização parcial conforme cronograma de fluxo da escritura.",
  },
  {
    id: "liq-004",
    ref: "#MB-2024-1455",
    name: "Captação Token RWA",
    counterparty: "Fundo XP Investimentos",
    email: "rwa@xp.com.br",
    amount: "R$ 1.200.000,00",
    type: "RWA",
    vencimento: "16/04/2026",
    bank: "XP Investimentos · Cc 44567-8",
    context: "Captação de novo lote de tokens RWA lastreados em recebíveis imobiliários. Necessário confirmar alocação on-chain.",
  },
  {
    id: "liq-005",
    ref: "#MB-2024-1612",
    name: "Amortização FIDC Mezz",
    counterparty: "Banco Modal",
    email: "estruturados@modal.com.br",
    amount: "R$ 215.000,00",
    type: "FIDC",
    vencimento: "17/04/2026",
    bank: "Modal · Cc 12334-5",
    context: "Pagamento de cota mezanino do FIDC conforme regulamento. Liquidação via câmara B3.",
  },
];

const BADGE_MAP = { pending: ["badge-pending","PENDENTE"], generating: ["badge-generating","GERANDO"], awaiting: ["badge-awaiting","MONITORANDO"], done: ["badge-done","CONCLUÍDO"] };
const TYPE_COLORS = { CRI: "#ff8c42", CRA: "#4b8dff", DEB: "#ffb84f", RWA: "#c084fc", FIDC: "#fb7185" };

const buildDraft = (p) =>
`Prezado time de Tesouraria,

Solicito a confirmação do processo de liquidação referente ao contrato ${p.ref}, no valor de ${p.amount}, com vencimento em ${p.vencimento}.

Tipo de ativo: ${p.type}
Contraparte: ${p.counterparty}

Dados para crédito:
• ${p.bank}
• CNPJ: 12.345.678/0001-99

${p.context}

Caso o pagamento já tenha sido processado, por favor encaminhe o comprovante para fins de conciliação e registro no sistema.

Atenciosamente,
BERO — Operações Digitais | Mercado Bitcoin`;

function useTyping(text, speed, active) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active) return;
    setDisplayed(""); setDone(false);
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(iv); setDone(true); }
    }, speed);
    return () => clearInterval(iv);
  }, [active, text]);
  return { displayed, done };
}

const initState = () => Object.fromEntries(PROCESSES.map(p => [p.id, {
  status: "pending", draft: "", draftReady: false, generating: false,
  sent: false, bankPct: 0, bankDone: false, replyReceived: false, timeline: []
}]));

export default function App() {
  const [selected, setSelected] = useState(PROCESSES[0].id);
  const [states, setStates] = useState(initState());
  const [showModal, setShowModal] = useState(false);

  const proc = PROCESSES.find(p => p.id === selected);
  const st = states[selected];

  const update = (id, patch) => setStates(prev => ({ ...prev, [id]: { ...prev[id], ...patch } }));

  const fmt = (offset = 0) => new Date(Date.now() + offset * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const addTl = (id, item, delay = 0) => setTimeout(() =>
    setStates(prev => ({ ...prev, [id]: { ...prev[id], timeline: [...prev[id].timeline, { ...item, uid: Math.random() }] } })), delay);

  // Typing logic per process
  const draft = buildDraft(proc);
  const { displayed, done } = useTyping(draft, 10, st.generating);
  useEffect(() => { if (done && st.generating) update(selected, { generating: false, draftReady: true, status: "pending" }); }, [done]);

  const handleGenerate = () => update(selected, { generating: true, draftReady: false, draft: "" });

  const handleSend = () => {
    setShowModal(false);
    const id = selected;
    update(id, { sent: true, status: "awaiting" });
    addTl(id, { color: "green", pill: "ENVIADO", pillColor: "pill-green", time: fmt(), title: "Email enviado via Gmail", desc: `Para: ${proc.email}` }, 0);
    addTl(id, { color: "warn", pill: "MONITORANDO", pillColor: "pill-warn", time: fmt(1), title: "Monitoramento iniciado", desc: `Aguardando crédito em ${proc.bank} e reply na thread` }, 900);

    let pct = 0;
    const iv = setInterval(() => {
      pct += Math.random() * 9 + 3;
      if (pct >= 100) {
        pct = 100; clearInterval(iv);
        setStates(prev => ({ ...prev, [id]: { ...prev[id], bankPct: 100, bankDone: true } }));
        addTl(id, { color: "green", pill: "CONFIRMADO", pillColor: "pill-green", time: fmt(840), title: `Pagamento confirmado — ${proc.bank.split('·')[0].trim()}`, desc: `TED de ${proc.amount} identificado · Conta ${proc.bank.split('·')[1]?.trim() || ""}` }, 8400);
        setTimeout(() => {
          setStates(prev => {
            const allDone = prev[id].replyReceived;
            return { ...prev, [id]: { ...prev[id], status: allDone ? "done" : prev[id].status } };
          });
        }, 8500);
      } else {
        setStates(prev => ({ ...prev, [id]: { ...prev[id], bankPct: pct } }));
      }
    }, 650);

    setTimeout(() => {
      setStates(prev => {
        const newStatus = prev[id].bankDone ? "done" : prev[id].status;
        return { ...prev, [id]: { ...prev[id], replyReceived: true, status: newStatus } };
      });
      addTl(id, { color: "blue", pill: "REPLY", pillColor: "pill-blue", time: fmt(1320), title: "Resposta recebida na thread", desc: `"Confirmamos o pagamento processado. Comprovante segue em anexo." — ${proc.counterparty}` }, 0);
    }, 13200);
  };

  const statusLabel = { pending: "Pendente", generating: "Gerando", awaiting: "Monitorando", done: "Concluído" };

  return (
    <>
      <style>{styles}</style>
      <div className="app">

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="sidebar-header">
            <div className="sidebar-header-top">
              <div className="hd" />
              <span className="sidebar-title">Liquidações</span>
              <span className="sidebar-count">{PROCESSES.length}</span>
            </div>
            <div className="sidebar-sub">Mercado Bitcoin · Ops Digital</div>
          </div>

          <div className="process-list">
            {PROCESSES.map(p => {
              const pst = states[p.id];
              const [badgeClass, badgeLabel] = BADGE_MAP[pst.status];
              return (
                <div
                  key={p.id}
                  className={`proc-card status-${pst.status} ${selected === p.id ? "active" : ""}`}
                  onClick={() => setSelected(p.id)}
                >
                  <div className="proc-card-top">
                    <span className="proc-ref">{p.ref}</span>
                    <span className={`proc-badge ${badgeClass}`}>{badgeLabel}</span>
                  </div>
                  <div className="proc-name">{p.name}</div>
                  <div className="proc-meta">
                    <span>{p.counterparty}</span>
                    <span style={{ color: TYPE_COLORS[p.type], fontWeight: 600 }}>{p.type}</span>
                  </div>
                  <div className="proc-amount">{p.amount}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <div className="main-inner">

            <div className="main-header">
              <div className="main-header-info">
                <div className="main-header-ref">{proc.ref} · {proc.type} · Venc. {proc.vencimento}</div>
                <div className="main-header-title">{proc.name}</div>
                <div className="main-header-meta">{proc.counterparty} — {proc.bank}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: TYPE_COLORS[proc.type], background: `${TYPE_COLORS[proc.type]}18`, border: `1px solid ${TYPE_COLORS[proc.type]}30`, padding: "3px 10px", borderRadius: 4 }}>{proc.type}</span>
                <span className="tag-mb">MB OPS</span>
              </div>
            </div>

            {/* Compose + Draft */}
            <div className="grid2">
              <div className="card">
                <div className="card-label">01 — Composição</div>
                <div className="field"><label>PARA</label><input defaultValue={proc.email} key={proc.id + "-to"} /></div>
                <div className="field"><label>ASSUNTO</label><input defaultValue={`Liquidação ${proc.type} — ${proc.ref}`} key={proc.id + "-sub"} /></div>
                <div className="field"><label>VALOR</label><input value={proc.amount} readOnly style={{ color: "var(--accent)" }} /></div>
                <div className="field"><label>CONTEXTO</label><textarea rows={3} defaultValue={proc.context} key={proc.id + "-ctx"} /></div>
                <div className="btn-row">
                  <button className="btn btn-ai" onClick={handleGenerate} disabled={st.generating || st.sent}>
                    {st.generating ? "⟳  Gerando rascunho..." : st.draftReady ? "↺  Regerar email" : "✦  Gerar email com IA"}
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="card-label">02 — Rascunho IA</div>
                <div className="ai-box">
                  {(st.generating || st.draftReady) ? (
                    <>
                      <div className="ai-badge">GEMINI 3 PRO</div>
                      {st.generating ? displayed : buildDraft(proc)}
                      {st.generating && !done && <span className="cursor" />}
                    </>
                  ) : (
                    <span style={{ color: "var(--muted)", fontSize: 12 }}>
                      Clique em "Gerar email com IA" para criar o rascunho baseado no processo selecionado...
                    </span>
                  )}
                </div>
                <div className="btn-row">
                  <button className="btn btn-ghost" disabled={!st.draftReady || st.sent} onClick={handleGenerate}>↺</button>
                  <button className="btn btn-send" disabled={!st.draftReady || st.sent} onClick={() => setShowModal(true)}>
                    {st.sent ? "✓  Enviado" : "→  Aprovar e Enviar"}
                  </button>
                </div>
              </div>
            </div>

            {/* Monitoring */}
            {st.sent && (
              <>
                <div className="divider"><span>Monitoramento em tempo real</span></div>
                <div className="monitor-grid">
                  <div className="mon">
                    <div className="mon-label">💳  {proc.bank}</div>
                    <div className="mon-value" style={{ color: st.bankDone ? "var(--accent)" : "var(--text)" }}>
                      {st.bankDone ? proc.amount : `${Math.round(st.bankPct)}%`}
                    </div>
                    <div className="mon-status">
                      <div className={`sdot ${st.bankDone ? "active" : "warn"}`} />
                      <span style={{ color: st.bankDone ? "var(--accent)" : "var(--warn)", fontFamily: "var(--mono)", fontSize: 11 }}>
                        {st.bankDone ? "Crédito confirmado" : "Aguardando TED..."}
                      </span>
                    </div>
                    <div className="pbar"><div className={`pfill ${st.bankDone ? "green" : "warn"}`} style={{ width: `${st.bankPct}%` }} /></div>
                  </div>

                  <div className="mon">
                    <div className="mon-label">📨  Thread de Email</div>
                    <div className="mon-value" style={{ fontSize: 15, paddingTop: 4, color: st.replyReceived ? "var(--accent2)" : "var(--text)" }}>
                      {st.replyReceived ? "Reply recebido" : "Aguardando resposta..."}
                    </div>
                    <div className="mon-status">
                      <div className={`sdot ${st.replyReceived ? "active" : "warn"}`} />
                      <span style={{ color: st.replyReceived ? "var(--accent2)" : "var(--warn)", fontFamily: "var(--mono)", fontSize: 11 }}>
                        {st.replyReceived ? "Resposta detectada na thread" : "Monitorando thread..."}
                      </span>
                    </div>
                    {st.replyReceived && (
                      <div className="reply-box">
                        <div className="reply-box-hd"><span>{proc.email}</span><span>14:32</span></div>
                        <div className="reply-box-body">"Confirmamos o pagamento processado. Comprovante segue em anexo."</div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Timeline */}
            {st.sent && st.timeline.length > 0 && (
              <>
                <div className="divider"><span>Linha do tempo</span></div>
                <div className="timeline-card">
                  <div className="card-label">Eventos da operação</div>
                  <div className="tl">
                    {st.timeline.map((item, idx) => (
                      <div key={item.uid} className="tl-item" style={{ animationDelay: `${idx * 0.04}s` }}>
                        <div className={`tl-dot ${item.color}`}><div className="tl-inner" /></div>
                        <div className="tl-time">{item.time}</div>
                        <div className="tl-title">{item.title}<span className={`pill ${item.pillColor}`}>{item.pill}</span></div>
                        <div className="tl-desc">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!st.sent && (
              <div style={{ textAlign: "center", padding: "40px 0", fontFamily: "var(--mono)", fontSize: 11, color: "var(--border)" }}>
                Gere o email e aprove o envio para iniciar o monitoramento desta operação.
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Confirmar envio</h2>
            <p>Após o envio, o sistema inicia monitoramento do pagamento e da thread de email automaticamente.</p>
            <div className="modal-summary">
              <span style={{ color: "var(--muted)" }}>Processo: </span>{proc.ref} — {proc.name}<br />
              <span style={{ color: "var(--muted)" }}>Para: </span>{proc.email}<br />
              <span style={{ color: "var(--muted)" }}>Valor monitorado: </span><span style={{ color: "var(--accent)" }}>{proc.amount}</span><br />
              <span style={{ color: "var(--muted)" }}>Banco: </span>{proc.bank}
            </div>
            <div className="modal-actions">
              <button className="btn btn-cancel" onClick={() => setShowModal(false)}>✕  Cancelar</button>
              <button className="btn btn-confirm btn" onClick={handleSend}>✓  Confirmar envio</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
