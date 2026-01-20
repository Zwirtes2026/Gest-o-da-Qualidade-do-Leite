
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CHECKLIST, COLORS } from './constants';
import { ResponseType, VisitData, Statistics, VisitRecord } from './types';

const toTitleCase = (str: string) => {
  if (!str) return '';
  return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const SignatureModal: React.FC<{
  label: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: string | null) => void;
  savedData: string | null;
}> = ({ label, isOpen, onClose, onSave, savedData }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight - 100;
      const ctx = canvas.getContext('2d');
      if (ctx && savedData) {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = savedData;
      }
    }
  }, [isOpen]);

  const getCoordinates = (e: any) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left),
      y: (clientY - rect.top)
    };
  };

  const start = (e: any) => {
    isDrawing.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      const pos = getCoordinates(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000';
    }
  };

  const move = (e: any) => {
    if (!isDrawing.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      const pos = getCoordinates(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };

  const stop = () => {
    isDrawing.current = false;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col no-print">
      <div className="bg-zinc-900 p-4 text-white flex justify-between items-center">
        <h2 className="font-black uppercase text-sm tracking-widest">{label}</h2>
        <div className="flex gap-4">
          <button onClick={() => {
            const ctx = canvasRef.current?.getContext('2d');
            ctx?.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
          }} className="bg-red-600 px-4 py-2 rounded-lg font-bold text-xs">LIMPAR</button>
          <button onClick={() => {
            onSave(canvasRef.current!.toDataURL());
            onClose();
          }} className="bg-green-600 px-4 py-2 rounded-lg font-bold text-xs">SALVAR</button>
        </div>
      </div>
      <div className="flex-1 bg-gray-50 overflow-hidden relative">
        <canvas 
          ref={canvasRef} 
          onMouseDown={start} onMouseMove={move} onMouseUp={stop} onMouseOut={stop}
          onTouchStart={start} onTouchMove={move} onTouchEnd={stop}
          className="w-full h-full cursor-crosshair touch-none"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
            <span className="text-4xl font-black rotate-[-45deg] border-4 p-4 border-black text-black">ASSINE AQUI</span>
        </div>
      </div>
      <div className="bg-gray-100 p-2 text-center text-[10px] text-zinc-900 font-bold uppercase italic">
        Dica: Gire o aparelho para uma área maior de assinatura
      </div>
    </div>
  );
};

const SignaturePad: React.FC<{
  label: string;
  onSave: (data: string | null) => void;
  savedData: string | null;
}> = ({ label, onSave, savedData }) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white p-4 rounded-xl border shadow-sm mb-4 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setModalOpen(true)}>
        <p className="text-[10px] font-black text-black uppercase mb-2 flex items-center gap-2">
          <i className="fa-solid fa-signature text-blue-600"></i> {label}
        </p>
        <div className="relative h-28 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
          {savedData ? (
            <img src={savedData} className="max-h-full max-w-full object-contain mix-blend-multiply" />
          ) : (
            <span className="text-[10px] text-zinc-400 font-bold uppercase">Clique para assinar</span>
          )}
        </div>
      </div>
      <SignatureModal 
        label={label} 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSave={onSave} 
        savedData={savedData} 
      />
    </>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<'nova' | 'historico'>('nova');
  const [isReportMode, setIsReportMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<VisitRecord[]>([]);
  const [producerSignature, setProducerSignature] = useState<string | null>(null);
  const [technicianSignature, setTechnicianSignature] = useState<string | null>(null);
  
  const [visitData, setVisitData] = useState<VisitData>({
    producerName: '', farmName: '', route: '', technicianName: '',
    date: new Date().toISOString().split('T')[0], notes: '', answers: {}
  });

  const [filter, setFilter] = useState({ 
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('laticinios_modelo_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const stats: Statistics = useMemo(() => {
    let conf = 0, nconf = 0;
    Object.values(visitData.answers).forEach(v => {
      if (v === ResponseType.CONFORME) conf++;
      else if (v === ResponseType.NAO_CONFORME) nconf++;
    });
    const total = conf + nconf;
    const percentageValue = total > 0 ? (conf / total) * 100 : 0;
    
    let grade = 'D';
    if (percentageValue >= 70) grade = 'A';
    else if (percentageValue >= 40) grade = 'B';
    else if (percentageValue >= 10) grade = 'C';

    return { 
      conformities: conf, nonConformities: nconf, notApplicable: 0, totalScore: 0,
      percentConforming: percentageValue.toFixed(1),
      percentNonConforming: grade
    };
  }, [visitData.answers]);

  const saveToHistory = () => {
    const record: VisitRecord = {
      id: Date.now().toString(),
      date: visitData.date,
      producerName: visitData.producerName,
      route: visitData.route,
      conformity: stats.percentConforming,
      technicianName: user || ''
    };
    const newHistory = [...history, record];
    setHistory(newHistory);
    localStorage.setItem('laticinios_modelo_history', JSON.stringify(newHistory));
  };

  const filteredHistory = useMemo(() => {
    return history
      .filter(item => {
        const isTechnician = item.technicianName === user;
        const isAfterStart = item.date >= filter.start;
        const isBeforeEnd = item.date <= filter.end;
        return isTechnician && isAfterStart && isBeforeEnd;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [history, user, filter]);

  const exportPDF = async () => {
    if (!reportRef.current) return;
    setIsGenerating(true);
    const fileName = `Relatorio_PQFL_${visitData.producerName.replace(/\s/g, '_')}.pdf`;
    const opt = {
      margin: 0,
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true, width: 794 }, 
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    try {
      // @ts-ignore
      await html2pdf().from(reportRef.current).set(opt).save();
    } catch (e) { 
        console.error(e);
        alert("Erro ao gerar PDF.");
    } finally { 
        setIsGenerating(false); 
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const u = loginForm.username.trim().toLowerCase();
    const p = loginForm.password.trim();
    if ((u === 'sandro' && p === '1530') || (u === 'guilherme' && p === '123')) {
      const name = toTitleCase(u);
      setUser(name);
      setVisitData(prev => ({ ...prev, technicianName: name }));
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-50">
        <div className="w-full max-w-md bg-white p-8 rounded-[2rem] shadow-2xl border border-zinc-100 flex flex-col items-center">
          <div className="logo-container mb-8 scale-110">
            <div className="pdf-logo-wrapper">
              <span className="pdf-logo-text-top">Laticínios</span>
              <div className="pdf-logo-box">MODELO</div>
            </div>
          </div>
          <h2 className="text-xl font-black text-black mb-2 uppercase tracking-tight">Login do Técnico</h2>
          
          <form onSubmit={handleLogin} className="w-full space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-black uppercase ml-2">Usuário</label>
              <input 
                type="text" 
                placeholder="Ex: Sandro" 
                className="w-full bg-zinc-100 p-4 rounded-2xl font-bold border-2 border-transparent focus:border-black outline-none transition-all text-black placeholder:text-zinc-400"
                value={loginForm.username}
                onChange={e => setLoginForm({...loginForm, username: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-black uppercase ml-2">Senha</label>
              <input 
                type="password" 
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="••••" 
                className="w-full bg-zinc-100 p-4 rounded-2xl font-bold border-2 border-transparent focus:border-black outline-none transition-all text-black placeholder:text-zinc-400"
                style={{ color: '#000' }}
                value={loginForm.password}
                onChange={e => setLoginForm({...loginForm, password: e.target.value})}
              />
            </div>
            {loginError && <p className="text-red-600 text-[10px] font-black uppercase text-center">Usuário ou senha incorretos!</p>}
            <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase shadow-lg hover:bg-zinc-800 transition-all mt-4">Entrar no Sistema</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {isGenerating && (
        <div className="fixed inset-0 bg-black/60 z-[300] flex flex-col items-center justify-center text-white backdrop-blur-sm no-print">
          <div className="loader rounded-full border-8 h-20 w-20 mb-4 border-white"></div>
          <h2 className="text-xl font-black uppercase tracking-tighter">Gerando Documento...</h2>
        </div>
      )}

      {!isReportMode && (
        <div className="flex gap-2 mb-6 bg-white p-1 rounded-2xl border shadow-sm no-print">
          <button onClick={() => setActiveTab('nova')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 ${activeTab === 'nova' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400'}`}>
            <i className="fa-solid fa-clipboard-check"></i> Nova Inspeção
          </button>
          <button onClick={() => setActiveTab('historico')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 ${activeTab === 'historico' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400'}`}>
            <i className="fa-solid fa-list-ul"></i> Histórico
          </button>
          <button onClick={() => setUser(null)} className="px-4 text-zinc-300 hover:text-red-600 transition-colors" title="Sair"><i className="fa-solid fa-power-off"></i></button>
        </div>
      )}

      {activeTab === 'nova' ? (
        !isReportMode ? (
          <div className="space-y-6 pb-12">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-black text-blue-900 uppercase">LATICÍNIOS MODELO</h1>
              <p className="text-xs font-bold text-zinc-400 uppercase">Relatório de Visita Técnica - PQFL</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
              <input placeholder="Nome do Produtor" className="w-full bg-gray-50 p-4 rounded-xl font-bold text-black border-2 border-transparent focus:border-red-600 outline-none" value={visitData.producerName} onChange={e => setVisitData({...visitData, producerName: toTitleCase(e.target.value)})} />
              <input placeholder="Nome da Propriedade" className="w-full bg-gray-50 p-4 rounded-xl font-bold text-black border-2 border-transparent focus:border-red-600 outline-none" value={visitData.farmName} onChange={e => setVisitData({...visitData, farmName: toTitleCase(e.target.value)})} />
              <input placeholder="Rota de Coleta" className="w-full bg-gray-50 p-4 rounded-xl font-bold text-black border-2 border-transparent focus:border-red-600 outline-none" value={visitData.route} onChange={e => setVisitData({...visitData, route: toTitleCase(e.target.value)})} />
              <input type="date" className="w-full bg-gray-50 p-4 rounded-xl font-bold text-black border-2 border-transparent focus:border-red-600 outline-none" value={visitData.date} onChange={e => setVisitData({...visitData, date: e.target.value})} />
              <input placeholder="Técnico Responsável" className="w-full bg-gray-50 p-4 rounded-xl font-bold text-black border-2 border-transparent focus:border-red-600 outline-none md:col-span-2" value={visitData.technicianName} onChange={e => setVisitData({...visitData, technicianName: toTitleCase(e.target.value)})} />
            </div>

            <div className="space-y-4">
              {CHECKLIST.map(item => (
                <div key={item.id} className="bg-white p-6 rounded-2xl border shadow-sm">
                  <p className="text-[10px] font-black text-red-600 uppercase mb-1">{item.category}</p>
                  <h3 className="font-bold text-zinc-800 mb-4">{item.title}</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <button onClick={() => setVisitData(p => ({...p, answers: {...p.answers, [item.id]: ResponseType.CONFORME}}))} className={`py-3 rounded-xl font-black text-xs transition-all ${visitData.answers[item.id] === ResponseType.CONFORME ? 'bg-green-600 text-white shadow-lg' : 'bg-green-50 text-green-700'}`}>CONFORME</button>
                    <button onClick={() => setVisitData(p => ({...p, answers: {...p.answers, [item.id]: ResponseType.NAO_CONFORME}}))} className={`py-3 rounded-xl font-black text-xs transition-all ${visitData.answers[item.id] === ResponseType.NAO_CONFORME ? 'bg-red-600 text-white shadow-lg' : 'bg-red-50 text-red-700'}`}>NÃO CONFORME</button>
                    <button onClick={() => setVisitData(p => ({...p, answers: {...p.answers, [item.id]: ResponseType.NAO_SE_APLICA}}))} className={`py-3 rounded-xl font-black text-xs transition-all ${visitData.answers[item.id] === ResponseType.NAO_SE_APLICA ? 'bg-zinc-600 text-white shadow-lg' : 'bg-zinc-100 text-zinc-700'}`}>N/A</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SignaturePad label="Assinatura do Produtor" savedData={producerSignature} onSave={setProducerSignature} />
              <SignaturePad label="Assinatura do Técnico" savedData={technicianSignature} onSave={setTechnicianSignature} />
            </div>

            <button 
              onClick={() => {
                if (Object.keys(visitData.answers).length === CHECKLIST.length) {
                  saveToHistory();
                  setIsReportMode(true);
                  window.scrollTo(0,0);
                } else {
                  alert(`Por favor, responda todos os 27 itens da inspeção.`);
                }
              }}
              className="w-full bg-blue-900 text-white py-6 rounded-3xl font-black uppercase shadow-xl hover:bg-blue-800 transition-all"
            >
              Concluir Visita e Gerar Relatório
            </button>
          </div>
        ) : (
          <div className="bg-white min-h-screen">
            <div className="no-print flex gap-2 md:gap-4 mb-8">
              <button onClick={() => setIsReportMode(false)} className="flex-1 py-4 bg-gray-100 rounded-xl font-black text-xs uppercase border text-black">Voltar e Editar</button>
              <button onClick={exportPDF} className="flex-[2] py-4 bg-red-600 text-white rounded-xl font-black text-xs uppercase shadow-xl flex items-center justify-center gap-2">
                <i className="fa-solid fa-file-pdf"></i> Salvar / Exportar PDF
              </button>
            </div>

            {/* Content for PDF Generation */}
            <div ref={reportRef} id="report-content" className="bg-white" style={{ width: '210mm', minWidth: '210mm', margin: '0 auto', background: '#fff' }}>
              
              {/* --- PÁGINA 1: Cabeçalho + Dados + Indicadores 1 a 27 --- */}
              <div className="flex flex-col overflow-hidden" style={{ height: '296mm', width: '210mm', padding: '10mm 12mm', boxSizing: 'border-box', pageBreakAfter: 'always' }}>
                <table className="official-header text-black w-full border-collapse" style={{ border: '1.5px solid #000' }}>
                  <tbody>
                    <tr>
                      <td rowSpan={4} className="w-[20%] text-center p-1" style={{ border: '1.5px solid #000' }}>
                         <div className="pdf-logo-wrapper mx-auto">
                            <span className="pdf-logo-text-top" style={{ fontSize: '7px' }}>Laticínios</span>
                            <div className="pdf-logo-box" style={{ fontSize: '16px', padding: '2px 5px' }}>MODELO</div>
                         </div>
                      </td>
                      <td rowSpan={4} className="w-[55%] text-center p-1" style={{ border: '1.5px solid #000' }}>
                        <h1 className="text-[11px] font-black uppercase leading-tight tracking-tight text-black">PLANO DE QUALIFICAÇÃO DE FORNECEDORES DE LEITE</h1>
                      </td>
                      <td className="w-[25%] text-[8px] font-black bg-gray-100 text-black p-0.5 px-3" style={{ border: '1.5px solid #000' }}>PQFL</td>
                    </tr>
                    <tr>
                      <td className="text-[7.5px] font-bold text-black p-0.5 px-3" style={{ border: '1.5px solid #000' }}>Elaboração: 13/09/2019</td>
                    </tr>
                    <tr>
                      <td className="text-[7.5px] font-bold text-black p-0.5 px-3" style={{ border: '1.5px solid #000' }}>Revisão: 05 - 10/01/2026</td>
                    </tr>
                    <tr>
                      <td className="text-[7.5px] font-bold text-black p-0.5 px-3" style={{ border: '1.5px solid #000' }}>Página 60 de 63</td>
                    </tr>
                  </tbody>
                </table>

                <div className="flex justify-between items-center mt-2 mb-2">
                  <div className="text-left border-l-4 border-red-600 pl-3">
                    <h2 className="text-[10px] font-black text-black uppercase leading-none">RELATÓRIO DE VISITA TÉCNICA - CPP/CCS - PQFL</h2>
                  </div>
                  <div className="flex gap-4">
                    <div className="technical-circle w-12 h-12" style={{ border: '2px solid #E30613', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <span className="text-[10px] font-black text-red-600 leading-none">{stats.percentConforming}%</span>
                      <span className="text-[4px] font-black text-red-600 uppercase text-center mt-0.5 leading-none">Conforme</span>
                    </div>
                    <div className="technical-circle w-12 h-12" style={{ border: '2px solid #E30613', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <span className="text-lg font-black text-red-600 leading-none">{stats.percentNonConforming}</span>
                      <span className="text-[4px] font-black text-red-600 uppercase text-center mt-0.5 leading-none">Classe</span>
                    </div>
                  </div>
                </div>

                <div className="mb-2 p-1.5 bg-gray-50 border border-gray-200 rounded text-left grid grid-cols-2 gap-x-4 gap-y-0.5 text-black">
                    <p className="text-[8px] font-bold text-black uppercase leading-tight">Produtor: <span className="text-[9px] font-black text-black ml-1">{visitData.producerName}</span></p>
                    <p className="text-[8px] font-bold text-black uppercase leading-tight">Propriedade: <span className="text-[9px] font-black text-black ml-1">{visitData.farmName}</span></p>
                    <p className="text-[8px] font-bold text-black uppercase leading-tight">Rota: <span className="text-[9px] font-black text-black ml-1">{visitData.route}</span></p>
                    <p className="text-[8px] font-bold text-black uppercase leading-tight">Data: <span className="text-[9px] font-black text-black ml-1">{new Date(visitData.date).toLocaleDateString('pt-BR')}</span></p>
                    <p className="text-[8px] font-bold text-black uppercase col-span-2 leading-tight">Técnico Responsável: <span className="text-[9px] font-black text-black ml-1">{visitData.technicianName}</span></p>
                </div>

                <table className="w-full text-[8.2px] border-collapse text-black compact-table flex-1">
                  <thead className="bg-gray-800 text-white uppercase font-black">
                    <tr>
                      <th className="p-0.5 text-center w-8">#</th>
                      <th className="p-0.5 text-left">Indicador de Qualidade Avaliado</th>
                      <th className="p-0.5 text-center w-20">Status</th>
                      <th className="p-0.5 text-center w-10">Pontos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CHECKLIST.map((item, idx) => {
                      const ans = visitData.answers[item.id];
                      const score = ans === ResponseType.CONFORME ? 1 : (ans === ResponseType.NAO_CONFORME ? 0 : '-');
                      return (
                        <tr key={item.id} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                          <td className="text-center font-bold">{item.id}</td>
                          <td className="font-bold uppercase text-[7.5px] leading-tight">{item.title}</td>
                          <td className={`text-center font-black ${ans === ResponseType.CONFORME ? 'text-green-700' : ans === ResponseType.NAO_CONFORME ? 'text-red-700' : 'text-zinc-400'}`}>
                            {ans === ResponseType.CONFORME ? 'CONFORME' : ans === ResponseType.NAO_CONFORME ? 'NÃO CONF.' : 'N/A'}
                          </td>
                          <td className="text-center font-bold">{score}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* --- PÁGINA 2 em diante: Plano de Ação + Assinaturas --- */}
              <div className="flex flex-col overflow-hidden" style={{ minHeight: '296mm', width: '210mm', padding: '10mm 12mm', boxSizing: 'border-box', backgroundColor: '#fff' }}>
                <div className="mb-4 border-b-2 border-zinc-200 pb-2">
                   <h2 className="text-[13px] font-black text-blue-900 uppercase">PLANO DE AÇÃO TÉCNICA E RECOMENDAÇÕES</h2>
                   <p className="text-[10px] font-bold text-zinc-400 uppercase">Propriedade: {visitData.farmName} | Produtor: {visitData.producerName}</p>
                </div>

                <div className="text-left text-black flex-1">
                  <h3 className="text-[12px] font-black text-black uppercase border-b border-red-600 pb-1 mb-4 leading-none flex items-center gap-2">
                    <i className="fa-solid fa-list-check text-red-600"></i> Itens Requerendo Intervenção Técnica
                  </h3>
                  
                  {CHECKLIST.filter(item => visitData.answers[item.id] === ResponseType.NAO_CONFORME).length > 0 ? (
                    <div className="space-y-2">
                      {CHECKLIST.filter(item => visitData.answers[item.id] === ResponseType.NAO_CONFORME).map(item => (
                        <div key={item.id} className="p-2.5 bg-red-50/50 rounded-lg border border-red-100" style={{ pageBreakInside: 'avoid' }}>
                          <p className="text-[10px] font-black text-red-700 uppercase mb-1 leading-tight">{item.id}. {item.title}</p>
                          <div className="pl-4 text-black space-y-0.5">
                            {item.recommendations.map((rec, i) => (
                              <p key={i} className="text-[9.5px] font-bold text-zinc-800 leading-snug">• {rec}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-12 bg-green-50 rounded-2xl border border-green-200 text-center">
                      <i className="fa-solid fa-circle-check text-green-600 text-4xl mb-3"></i>
                      <p className="text-[13px] font-black text-green-700 uppercase tracking-widest">CONFORMIDADE TOTAL ATINGIDA</p>
                      <p className="text-[10px] font-bold text-green-600 mt-1 uppercase">Processos seguindo rigorosamente os padrões de qualidade PQFL.</p>
                    </div>
                  )}
                </div>

                {/* Assinaturas */}
                <div className="mt-8 border-t-2 border-zinc-100 pt-10" style={{ pageBreakInside: 'avoid' }}>
                   <div className="grid grid-cols-2 gap-16 text-center px-12">
                    <div className="flex flex-col items-center">
                      <div className="border-b-2 border-black w-full h-16 flex items-center justify-center mb-2">
                        {producerSignature && <img src={producerSignature} className="max-h-full max-w-full object-contain mix-blend-multiply" />}
                      </div>
                      <p className="text-[10px] font-black uppercase text-black leading-tight">Assinatura do Produtor</p>
                      <p className="text-[8.5px] font-bold text-zinc-600 italic truncate w-full mt-0.5 uppercase tracking-wider">{visitData.producerName}</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="border-b-2 border-black w-full h-16 flex items-center justify-center mb-2">
                        {technicianSignature && <img src={technicianSignature} className="max-h-full max-w-full object-contain mix-blend-multiply" />}
                      </div>
                      <p className="text-[10px] font-black uppercase text-black leading-tight">Assinatura do Técnico</p>
                      <p className="text-[8.5px] font-bold text-zinc-600 italic truncate w-full mt-0.5 uppercase tracking-wider">{visitData.technicianName}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pb-2 text-center">
                    <p className="text-[8.5px] font-bold text-zinc-400 uppercase tracking-widest border-t border-zinc-100 pt-4"></p>
                </div>
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="space-y-6 pb-12 no-print text-black">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-600 p-8 rounded-3xl shadow-lg text-white flex flex-col items-center justify-center">
              <span className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-70">Produtores Visitados</span>
              <span className="text-6xl font-black">{filteredHistory.length}</span>
              <span className="text-[9px] font-bold mt-2 uppercase opacity-50">Período de {new Date(filter.start).toLocaleDateString()} a {new Date(filter.end).toLocaleDateString()}</span>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border shadow-sm flex flex-col justify-center gap-4 text-black">
              <div className="space-y-2">
                <p className="text-[9px] font-black text-black uppercase">Filtrar por Data</p>
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" className="w-full border-2 p-3 rounded-xl text-xs font-bold text-black" value={filter.start} onChange={setFilter as any} />
                  <input type="date" className="w-full border-2 p-3 rounded-xl text-xs font-bold text-black" value={filter.end} onChange={setFilter as any} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border overflow-hidden shadow-sm text-black">
             <div className="p-5 bg-gray-900 text-white font-black uppercase text-[10px] tracking-widest flex justify-between items-center">
               <span>Histórico de Inspeções</span>
               <span className="bg-white/10 px-3 py-1 rounded-full">{filteredHistory.length} Registros</span>
             </div>
             <table className="w-full text-left text-xs border-collapse text-black">
                <thead className="bg-gray-50 font-black uppercase text-black text-[10px] border-b">
                  <tr><th className="p-5">Data</th><th className="p-5">Produtor</th><th className="p-5 text-center">Conformidade</th></tr>
                </thead>
                <tbody>
                  {filteredHistory.map(i => (
                    <tr key={i.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="p-5 text-black">{new Date(i.date).toLocaleDateString('pt-BR')}</td>
                      <td className="p-5 font-black uppercase text-black">{i.producerName}</td>
                      <td className="p-5 text-center"><span className={`px-3 py-1 rounded-full font-black text-[10px] ${Number(i.conformity) >= 70 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{i.conformity}%</span></td>
                    </tr>
                  ))}
                  {filteredHistory.length === 0 && (
                    <tr><td colSpan={3} className="p-20 text-center text-black font-bold uppercase text-[10px] tracking-widest">Nenhum registro encontrado</td></tr>
                  )}
                </tbody>
             </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
