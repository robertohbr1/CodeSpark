import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, CheckCircle, Code2, LayoutDashboard, ChevronRight, BookOpen, RotateCcw } from 'lucide-react';
import { challenges } from './challenges';
import { executeCode } from './utils/executeCode';
import { CheatsheetModal } from './CheatsheetModal';
import './index.css';

function App() {
  const getSavedCode = (id, fallback) => {
    try {
      const saved = localStorage.getItem('algoQuest_codes') || '{}';
      const codes = JSON.parse(saved);
      return codes[id] !== undefined ? codes[id] : fallback;
    } catch {
      return fallback;
    }
  };

  const [activeChallengeId, setActiveChallengeId] = useState(challenges[0].id);
  const activeChallenge = challenges.find(c => c.id === activeChallengeId);
  
  const [code, setCode] = useState(() => getSavedCode(activeChallengeId, activeChallenge.initialCode));
  const [results, setResults] = useState(null);
  const [completedChallenges, setCompletedChallenges] = useState([]);
  const [isCheatsheetOpen, setIsCheatsheetOpen] = useState(false);
  const [showDialogWarning, setShowDialogWarning] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('algoQuest_completed');
    if (saved) {
      try {
        setCompletedChallenges(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Update code when challenge changes
  useEffect(() => {
    setCode(getSavedCode(activeChallengeId, activeChallenge.initialCode));
    setResults(null);
  }, [activeChallengeId, activeChallenge.initialCode]);

  const handleCodeChange = (val) => {
    setCode(val);
    try {
      const saved = localStorage.getItem('algoQuest_codes') || '{}';
      const codes = JSON.parse(saved);
      codes[activeChallengeId] = val;
      localStorage.setItem('algoQuest_codes', JSON.stringify(codes));
    } catch (e) {
      // ignore
    }
  };

  const handleResetCode = () => {
    const start = performance.now();
    let result = false;
    let isBlocked = false;

    if (typeof window.confirm !== 'function') {
      isBlocked = true;
    } else {
      try {
        result = window.confirm('Tem certeza que deseja apagar sua solução e voltar ao código original?');
        const end = performance.now();
        // Se a resposta for false muito rapidamente (menos de 20ms), o navegador suprimiu o diálogo
        if (!result && (end - start) < 20) {
          isBlocked = true;
        }
      } catch (e) {
        isBlocked = true;
      }
    }

    if (isBlocked) {
      setShowDialogWarning(true);
      return;
    }

    if (result) {
      setCode(activeChallenge.initialCode);
      try {
        const saved = localStorage.getItem('algoQuest_codes') || '{}';
        const codes = JSON.parse(saved);
        delete codes[activeChallengeId];
        localStorage.setItem('algoQuest_codes', JSON.stringify(codes));
      } catch (e) {
        // ignore
      }
      setResults(null);
    }
  };

  const handleRunCode = () => {
    const res = executeCode(code, activeChallenge.tests);
    setResults(res);

    if (res.passedAll && !completedChallenges.includes(activeChallengeId)) {
      const newCompleted = [...completedChallenges, activeChallengeId];
      setCompletedChallenges(newCompleted);
      localStorage.setItem('algoQuest_completed', JSON.stringify(newCompleted));
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <Code2 size={24} color="var(--accent-primary)" />
          <h1>CodeSpark</h1>
        </div>
        <div className="challenge-list">
          {challenges.map(challenge => (
            <div
              key={challenge.id}
              className={`challenge-item ${activeChallengeId === challenge.id ? 'active' : ''} ${completedChallenges.includes(challenge.id) ? 'completed' : ''}`}
              onClick={() => setActiveChallengeId(challenge.id)}
            >
              <div className="challenge-icon">
                {completedChallenges.includes(challenge.id) ? (
                  <CheckCircle size={18} color="var(--success)" />
                ) : (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--border-color)' }}></div>
                )}
              </div>
              <span className="challenge-title">{challenge.title}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Area */}
      <main className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500 }}>
            <LayoutDashboard size={20} />
            <span>Desafios</span>
            <ChevronRight size={16} />
            <span style={{ color: 'var(--text-primary)' }}>{activeChallenge.title}</span>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn" style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }} onClick={() => setIsCheatsheetOpen(true)}>
              <BookOpen size={18} />
              Guia Rápido
            </button>
            <button className="btn btn-primary" onClick={handleRunCode}>
              <Play size={18} />
              Executar Código
            </button>
          </div>
        </header>

        <div className="workspace">
          {/* Instructions Panel */}
          <div className="panel instructions-panel">
            <div className="panel-header">
              Instruções
            </div>
            <div className="panel-content">
              <h2 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>{activeChallenge.title}</h2>
              <div 
                className="instructions-content" 
                dangerouslySetInnerHTML={{ __html: activeChallenge.description.replace(/\n/g, '<br/>') }}
              />

              {/* Results Area */}
              {results && (
                <div className="results-area">
                  <h3 style={{ marginBottom: '12px', fontSize: '1rem' }}>Resultados:</h3>
                  
                  {results.error ? (
                    <div className="error-message">
                      <strong>Erro de Execução:</strong><br/>
                      {results.error}
                    </div>
                  ) : (
                    <div>
                      {results.results.map((r, i) => (
                        <div key={i} className={`test-case ${r.passed ? 'passed' : 'failed'}`}>
                          <div className="test-header">
                            <span>Teste {i + 1}</span>
                            <span>{r.passed ? '✓ Passou' : '✗ Falhou'}</span>
                          </div>
                          <div className="test-details">
                            <div><strong>Entrada:</strong> {r.input}</div>
                            <div><strong>Esperado:</strong> {String(r.expected)}</div>
                            {!r.passed && <div><strong>Obtido:</strong> {String(r.actual)}</div>}
                          </div>
                        </div>
                      ))}
                      
                      {results.passedAll && (
                        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0', color: '#065f46', textAlign: 'center', fontWeight: 'bold' }}>
                          🎉 Parabéns! Você passou em todos os testes!
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Editor Panel */}
          <div className="panel editor-panel">
            <div className="panel-header" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Editor de Código</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', backgroundColor: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: '4px', fontWeight: 'normal' }}>JavaScript</span>
              </div>
              
              <button 
                className="icon-btn" 
                style={{ fontSize: '0.8rem', gap: '6px', display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', padding: '4px 10px', backgroundColor: 'var(--bg-primary)' }} 
                onClick={handleResetCode} 
                title="Restaurar código original"
              >
                <RotateCcw size={14} /> Restaurar Original
              </button>
            </div>
            <div className="panel-content" style={{ padding: 0 }}>
              <div className="editor-wrapper">
                <Editor
                  height="100%"
                  defaultLanguage="javascript"
                  theme="light"
                  value={code}
                  onChange={handleCodeChange}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: 'var(--font-mono)',
                    lineHeight: 24,
                    padding: { top: 16 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    formatOnPaste: true,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      {isCheatsheetOpen && (
        <CheatsheetModal onClose={() => setIsCheatsheetOpen(false)} />
      )}

      {showDialogWarning && (
        <div className="modal-overlay" onClick={() => setShowDialogWarning(false)} style={{ zIndex: 2000 }}>
          <div className="modal-content" style={{ padding: '32px', maxWidth: '420px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: 'var(--error)', marginBottom: '16px', fontSize: '1.2rem' }}>Diálogos Bloqueados</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '1rem', lineHeight: '1.5' }}>
              O seu navegador está bloqueando as janelas nativas de confirmação.
              <br/><br/>
              Para reativá-las, procure um ícone de alerta na barra de endereços (lá em cima) e permita os pop-ups/diálogos, ou simplesmente <strong>recarregue a página</strong>.
            </p>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setShowDialogWarning(false)}>
              Entendi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
