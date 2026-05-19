// ============================================================
// Aprende a Programar — App React
// ============================================================
const { useState, useEffect, useMemo, useRef } = React;

// ===== Persistencia de progreso =====
const STORAGE_KEY = 'aprende-prog-progreso-v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: {}, xp: 0, streak: 1, hearts: 5, currentModule: 0, currentItem: 0 };
    return JSON.parse(raw);
  } catch (e) {
    return { completed: {}, xp: 0, streak: 1, hearts: 5, currentModule: 0, currentItem: 0 };
  }
}
function saveProgress(p) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {}
}

// ===== Tokenizador simple para minicode (resaltado de Python) =====
const KEYWORDS = new Set(['def','return','if','elif','else','while','for','in','and','or','not','True','False','None','try','except','import','from','as','pass','break','continue','print','input','int','float','str','bool','range','len']);

function colorizePython(text) {
  // Naive tokenizer for display only
  const out = [];
  const lines = text.split('\n');
  lines.forEach((line, li) => {
    const tokens = [];
    let i = 0;
    while (i < line.length) {
      const ch = line[i];
      // comment
      if (ch === '#') {
        tokens.push({ t: 'com', v: line.slice(i) });
        i = line.length; break;
      }
      // string
      if (ch === '"' || ch === "'") {
        const q = ch; let j = i + 1;
        while (j < line.length && line[j] !== q) j++;
        tokens.push({ t: 'str', v: line.slice(i, j + 1) });
        i = j + 1; continue;
      }
      // number
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < line.length && /[0-9.]/.test(line[j])) j++;
        tokens.push({ t: 'num', v: line.slice(i, j) });
        i = j; continue;
      }
      // identifier / keyword
      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
        const w = line.slice(i, j);
        if (KEYWORDS.has(w)) {
          if (['print','input','int','float','str','bool','range','len'].includes(w)) {
            tokens.push({ t: 'fn', v: w });
          } else {
            tokens.push({ t: 'kw', v: w });
          }
        } else {
          tokens.push({ t: 'plain', v: w });
        }
        i = j; continue;
      }
      // anything else
      tokens.push({ t: 'plain', v: ch });
      i++;
    }
    out.push(tokens);
    if (li < lines.length - 1) out.push('NEWLINE');
  });
  return out;
}

function CodeBlock({ text }) {
  const tokens = colorizePython(text);
  const elements = [];
  let key = 0;
  tokens.forEach((t) => {
    if (t === 'NEWLINE') { elements.push(<br key={key++} />); return; }
    t.forEach((tok) => {
      const cls = tok.t === 'plain' ? '' : tok.t;
      elements.push(<span key={key++} className={cls}>{tok.v}</span>);
    });
  });
  return <div className="minicode">{elements}</div>;
}

// ===== Renderer de nodos de lección =====
function LessonNode({ node }) {
  switch (node.type) {
    case 'p':
      return <p dangerouslySetInnerHTML={{ __html: formatMarkup(node.text) }} />;
    case 'note':
      return <div className="analogy" style={{ background: '#E3F2FF', borderColor: '#A6D8F4' }}>
        <div className="ico">💡</div>
        <div className="body" dangerouslySetInnerHTML={{ __html: formatMarkup(node.text) }} />
      </div>;
    case 'analogy':
      return <div className="analogy">
        <div className="ico">{node.icon}</div>
        <div className="body">
          <div className="label" style={{ fontSize: 11, letterSpacing: '0.12em', color: '#B07700', fontWeight: 900, textTransform: 'uppercase', marginBottom: 4 }}>{node.title || 'Analogía'}</div>
          <div dangerouslySetInnerHTML={{ __html: formatMarkup(node.text) }} />
        </div>
      </div>;
    case 'code':
      return <CodeBlock text={node.text} />;
    case 'vars':
      return <div className="viz">
        <h4>Cajas en memoria</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
          {node.items.map((v, i) => (
            <div className="var-box" key={i}>
              <div className="name">{v.name}</div>
              <div className="box">{v.value}</div>
              <div className="type">{v.type}</div>
            </div>
          ))}
        </div>
      </div>;
    case 'flow':
      return <div className="viz">
        <div className="flow-diagram">
          {node.steps.map((s, i) => (
            <React.Fragment key={i}>
              <FlowNode kind={s.kind} text={s.text} />
              {i < node.steps.length - 1 && <div className="flow-arrow" />}
            </React.Fragment>
          ))}
        </div>
      </div>;
    case 'flow-legend':
      return <FlowLegend />;
    case 'typetable':
      return <TypeTable />;
    case 'opstable':
      return <OpsTable kind={node.kind} />;
    case 'twocol':
      return <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '12px 0' }}>
        <div className="viz">
          <h4>{node.left.title}</h4>
          {node.left.items.map((i, k) => <div key={k} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, padding: '4px 0' }}>{i}</div>)}
        </div>
        <div className="viz">
          <h4>{node.right.title}</h4>
          {node.right.items.map((i, k) => <div key={k} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, padding: '4px 0', color: '#C66262' }}>{i}</div>)}
        </div>
      </div>;
    case 'whilesteps':
      return <WhileSteps />;
    case 'digit-ops':
      return <DigitOps />;
    case 'tracetable':
      return <TraceTable cols={node.cols} rows={node.rows} />;
    default:
      return null;
  }
}

function formatMarkup(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code style="background:#F2F4FA;padding:2px 6px;border-radius:6px;font-family:JetBrains Mono,monospace;font-size:0.92em">$1</code>');
}

function FlowNode({ kind, text }) {
  if (kind === 'dec') return <div className="flow-node dec"><span>{text}</span></div>;
  if (kind === 'io') return <div className="flow-node io"><span>{text}</span></div>;
  return <div className={`flow-node ${kind}`}>{text}</div>;
}

function FlowLegend() {
  const items = [
    { kind: 'start', label: 'Inicio / Fin', sample: 'Inicio' },
    { kind: 'io', label: 'Entrada / Salida', sample: 'Leer x' },
    { kind: 'proc', label: 'Proceso (asignación, cálculo)', sample: 'x = a + b' },
    { kind: 'dec', label: 'Decisión (condición)', sample: 'x > 0 ?' },
  ];
  return <div className="viz">
    <h4>Símbolos</h4>
    <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {items.map(it => (
        <div key={it.kind} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '6px 0' }}>
          <div style={{ width: 140, display: 'grid', placeItems: 'center', minHeight: 60 }}>
            <FlowNode kind={it.kind} text={it.sample} />
          </div>
          <div style={{ fontWeight: 800, fontSize: 14 }}>{it.label}</div>
        </div>
      ))}
    </div>
  </div>;
}

function TypeTable() {
  const rows = [
    { type: 'int', desc: 'Número entero', ex: '20, -7, 1000' },
    { type: 'float', desc: 'Número decimal', ex: '3.14, 0.5, -1.7' },
    { type: 'str', desc: 'Texto (entre comillas)', ex: '"Hola", \'Ana\'' },
    { type: 'bool', desc: 'Verdadero / Falso', ex: 'True, False' },
  ];
  return <div className="viz">
    <h4>Tipos básicos</h4>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>
      <thead>
        <tr style={{ background: 'var(--ink)', color: '#fff' }}>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Tipo</th>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Descripción</th>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Ejemplos</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.type}>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', color: 'var(--green-dark)', fontWeight: 900 }}>{r.type}</td>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', fontWeight: 700 }}>{r.desc}</td>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', color: '#666' }}>{r.ex}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>;
}

function OpsTable({ kind }) {
  const data = {
    arith: [
      ['+', 'Suma', '7 + 3 → 10'],
      ['-', 'Resta', '7 - 3 → 4'],
      ['*', 'Multiplicación', '7 * 3 → 21'],
      ['/', 'División', '7 / 2 → 3.5'],
      ['//', 'División entera', '7 // 2 → 3'],
      ['%', 'Módulo (resto)', '7 % 2 → 1'],
      ['**', 'Potencia', '2 ** 3 → 8'],
    ],
    rel: [
      ['==', 'Igual a', '5 == 5 → True'],
      ['!=', 'Distinto de', '5 != 3 → True'],
      ['>', 'Mayor que', '5 > 3 → True'],
      ['<', 'Menor que', '5 < 3 → False'],
      ['>=', 'Mayor o igual', '5 >= 5 → True'],
      ['<=', 'Menor o igual', '3 <= 5 → True'],
    ],
    logic: [
      ['and', 'Y — ambas verdaderas', 'True and False → False'],
      ['or', 'O — al menos una', 'True or False → True'],
      ['not', 'Niega', 'not True → False'],
    ]
  };
  return <div className="viz">
    <h4>Operadores</h4>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>
      <thead>
        <tr style={{ background: 'var(--ink)', color: '#fff' }}>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Op</th>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Significado</th>
          <th style={{ padding: '8px 12px', textAlign: 'left' }}>Ejemplo</th>
        </tr>
      </thead>
      <tbody>
        {data[kind].map(r => (
          <tr key={r[0]}>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', color: 'var(--blue-dark)', fontWeight: 900 }}>{r[0]}</td>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', fontWeight: 700 }}>{r[1]}</td>
            <td style={{ padding: '8px 12px', borderBottom: '1px solid var(--line)', color: '#666' }}>{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>;
}

function WhileSteps() {
  return <div className="viz">
    <h4>Las 3 partes de un while</h4>
    <div style={{ display: 'grid', gap: 10 }}>
      {[
        { n: 1, title: 'INICIALIZAR variable de control', code: 'n = 5', desc: 'Antes del while, dale un valor inicial.' },
        { n: 2, title: 'CONDICIÓN del while', code: 'while n > 0:', desc: 'Mientras esto sea verdadero, repite.' },
        { n: 3, title: 'MODIFICAR adentro del bucle', code: '    n = n - 1', desc: 'Esto hace que la condición eventualmente sea falsa.' },
      ].map(s => (
        <div key={s.n} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 10, background: '#fff', border: '2px solid var(--line)', borderRadius: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--green)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0 }}>{s.n}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
            <code style={{ background: 'var(--code-bg)', color: '#9DE56E', padding: '4px 10px', borderRadius: 6, fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{s.code}</code>
            <div style={{ fontSize: 13, marginTop: 6, color: 'var(--ink-light)', fontWeight: 700 }}>{s.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>;
}

function DigitOps() {
  return <div className="viz">
    <h4>Las dos operaciones clave</h4>
    <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <div style={{ background: '#fff', border: '2px solid var(--line)', borderRadius: 12, padding: 14 }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 900, color: 'var(--blue-dark)' }}>%  10</div>
        <div style={{ fontSize: 13, fontWeight: 700, margin: '6px 0' }}>Devuelve el RESTO al dividir por 10</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#666' }}>2083 % 10 → 3 (último dígito)</div>
      </div>
      <div style={{ background: '#fff', border: '2px solid var(--line)', borderRadius: 12, padding: 14 }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 900, color: 'var(--green-dark)' }}>// 10</div>
        <div style={{ fontSize: 13, fontWeight: 700, margin: '6px 0' }}>Descarta el último dígito (división entera)</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#666' }}>2083 // 10 → 208</div>
      </div>
    </div>
  </div>;
}

function TraceTable({ cols, rows }) {
  return <div className="viz">
    <h4>Traza paso a paso</h4>
    <table className="trace-table">
      <thead><tr>{cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, ri) => (
        <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
      ))}</tbody>
    </table>
  </div>;
}

// ============================================================
// EXERCISES
// ============================================================

// --- FillExercise: code template with ___N___ slots ---
function FillExercise({ exercise, onComplete }) {
  const blankIds = (exercise.template.match(/___\d+___/g) || []).map(m => parseInt(m.replace(/_/g, ''), 10));
  const initialState = {};
  blankIds.forEach(id => { initialState[id] = ''; });

  const [values, setValues] = useState(initialState);
  const [revealedHints, setRevealedHints] = useState(0);
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [solved, setSolved] = useState(false);

  const setVal = (id, v) => setValues(prev => ({ ...prev, [id]: v }));

  // Substitute blanks
  const buildCode = () => {
    let code = exercise.template;
    Object.entries(values).forEach(([id, v]) => {
      code = code.replace(new RegExp(`___${id}___`, 'g'), v || '');
    });
    return code;
  };

  const runTests = async () => {
    setRunning(true);
    const code = buildCode();
    const results = [];
    for (const test of exercise.tests) {
      const { output, success } = await window.runPython(code, test.inputs);
      const actual = window.normalizeOutput(output);
      const expected = (test.expected || '').replace(/\s+$/g, '');
      const ok = success && actual === expected;
      results.push({ test, ok, actual, errorLine: extractErrLine(output), code });
    }
    setTestResults(results);
    setRunning(false);
    if (results.every(r => r.ok)) {
      setSolved(true);
      onComplete && onComplete();
    }
  };

  const tryHint = () => {
    if (revealedHints < exercise.hints.length) setRevealedHints(revealedHints + 1);
  };

  // Render the template: split lines, then for each line split by ___N___ markers
  const lines = exercise.template.split('\n');
  const renderedLines = lines.map((line, li) => {
    const parts = line.split(/(___\d+___)/g);
    return (
      <div className="line-row" key={li}>
        {parts.map((part, pi) => {
          const m = part.match(/^___(\d+)___$/);
          if (m) {
            const id = parseInt(m[1], 10);
            const blankInfo = exercise.blanks.find(b => b.id === id);
            const status = solved ? 'correct' : '';
            return <span className="tok-blank" key={pi}>
              <input
                type="text"
                value={values[id] || ''}
                onChange={(e) => setVal(id, e.target.value)}
                placeholder={blankInfo?.placeholder || '___'}
                className={status}
                spellCheck={false}
                style={{ width: Math.max(8, (values[id]?.length || 8)) + 'ch' }}
              />
            </span>;
          }
          // tokenize the python text
          return <ColoredCode key={pi} text={part} />;
        })}
      </div>
    );
  });

  return (
    <div className="fade-in">
      <div className="editor-wrap">
        <div className="editor-head">
          <span className="dot r"></span><span className="dot y"></span><span className="dot g"></span>
          <span className="filename">ejercicio.py</span>
        </div>
        <div className="editor">
          <div className="gutter">
            {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <div className="code-area">{renderedLines}</div>
        </div>
      </div>

      <div className="row" style={{ margin: '12px 0' }}>
        <button className="btn" onClick={runTests} disabled={running}>
          {running ? 'Ejecutando…' : '▶ Probar código'}
        </button>
        <button className="btn ghost" onClick={tryHint} disabled={revealedHints >= exercise.hints.length}>
          💡 Pista ({revealedHints}/{exercise.hints.length})
        </button>
      </div>

      {Array.from({ length: revealedHints }).map((_, i) => (
        <div className="hint" key={i}>
          <div className="ico">💡</div>
          <div>
            <div className="label">Pista {i + 1}</div>
            <div>{exercise.hints[i]}</div>
          </div>
        </div>
      ))}

      {testResults && <TestResults results={testResults} />}

      {solved && (
        <div className="result ok">
          <div className="ico">✅</div>
          <div>
            <div className="title-line">¡Correcto! 🎉</div>
            <div className="sub">Has ganado +10 XP</div>
          </div>
        </div>
      )}
    </div>
  );
}

function ColoredCode({ text }) {
  // tokenize one fragment (no newlines expected)
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '#') { tokens.push({ t: 'com', v: text.slice(i) }); i = text.length; break; }
    if (ch === '"' || ch === "'") {
      const q = ch; let j = i + 1;
      while (j < text.length && text[j] !== q) j++;
      tokens.push({ t: 'str', v: text.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < text.length && /[0-9.]/.test(text[j])) j++;
      tokens.push({ t: 'num', v: text.slice(i, j) }); i = j; continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < text.length && /[A-Za-z0-9_]/.test(text[j])) j++;
      const w = text.slice(i, j);
      if (KEYWORDS.has(w)) {
        tokens.push({ t: ['print','input','int','float','str','bool','range','len'].includes(w) ? 'fn' : 'kw', v: w });
      } else {
        tokens.push({ t: 'plain', v: w });
      }
      i = j; continue;
    }
    tokens.push({ t: 'plain', v: ch }); i++;
  }
  return <span>{tokens.map((t, i) => <span key={i} className={t.t === 'plain' ? '' : 'tok-' + t.t}>{t.v}</span>)}</span>;
}

// --- FreeExercise: textarea editor ---
function FreeExercise({ exercise, onComplete }) {
  const [code, setCode] = useState(exercise.starter || '');
  const [revealedHints, setRevealedHints] = useState(0);
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [solved, setSolved] = useState(false);
  const textareaRef = useRef(null);

  const runTests = async () => {
    setRunning(true);
    const results = [];
    for (const test of exercise.tests) {
      const { output, success } = await window.runPython(code, test.inputs);
      const actual = window.normalizeOutput(output);
      const expected = (test.expected || '').replace(/\s+$/g, '');
      const ok = success && actual === expected;
      results.push({ test, ok, actual, errorLine: extractErrLine(output), code });
    }
    setTestResults(results);
    setRunning(false);
    if (results.every(r => r.ok)) {
      setSolved(true);
      onComplete && onComplete();
    }
  };

  const tryHint = () => {
    if (revealedHints < exercise.hints.length) setRevealedHints(revealedHints + 1);
  };

  const handleKey = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart, end = el.selectionEnd;
      const newVal = code.slice(0, start) + '    ' + code.slice(end);
      setCode(newVal);
      setTimeout(() => { el.selectionStart = el.selectionEnd = start + 4; }, 0);
    }
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="fade-in">
      <div className="editor-wrap">
        <div className="editor-head">
          <span className="dot r"></span><span className="dot y"></span><span className="dot g"></span>
          <span className="filename">ejercicio.py</span>
        </div>
        <div className="editor">
          <div className="gutter">
            {Array.from({ length: lineCount }).map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <div className="code-area">
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKey}
              spellCheck={false}
              rows={Math.max(6, lineCount)}
              style={{ minHeight: Math.max(120, lineCount * 22) }}
            />
          </div>
        </div>
      </div>

      <div className="row" style={{ margin: '12px 0' }}>
        <button className="btn" onClick={runTests} disabled={running}>
          {running ? 'Ejecutando…' : '▶ Probar código'}
        </button>
        <button className="btn ghost" onClick={tryHint} disabled={revealedHints >= exercise.hints.length}>
          💡 Pista ({revealedHints}/{exercise.hints.length})
        </button>
        <button className="btn ghost" onClick={() => setCode(exercise.starter || '')}>
          ↺ Reiniciar
        </button>
      </div>

      {Array.from({ length: revealedHints }).map((_, i) => (
        <div className="hint" key={i}>
          <div className="ico">💡</div>
          <div>
            <div className="label">Pista {i + 1}</div>
            <div>{exercise.hints[i]}</div>
          </div>
        </div>
      ))}

      {testResults && <TestResults results={testResults} />}

      {solved && (
        <div className="result ok">
          <div className="ico">✅</div>
          <div>
            <div className="title-line">¡Correcto! 🎉</div>
            <div className="sub">Has ganado +15 XP</div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- PredictExercise: multiple choice ---
function PredictExercise({ exercise, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === exercise.correctIndex) {
      onComplete && onComplete();
    }
  };

  const tryHint = () => {
    if (revealedHints < exercise.hints.length) setRevealedHints(revealedHints + 1);
  };

  return (
    <div className="fade-in">
      <div className="statement" style={{ background: 'var(--code-bg)', color: '#fff', fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'pre-wrap' }}>
        {exercise.statement}
      </div>
      <div className="choice-grid">
        {exercise.choices.map((c, i) => {
          let cls = 'choice';
          if (submitted) {
            if (i === exercise.correctIndex) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          } else if (selected === i) cls += ' selected';
          return (
            <button key={i} className={cls} onClick={() => !submitted && setSelected(i)} disabled={submitted}>
              <span className="letter">{String.fromCharCode(65 + i)}</span>
              <span>{c}</span>
            </button>
          );
        })}
      </div>

      <div className="row" style={{ margin: '12px 0' }}>
        <button className="btn" onClick={submit} disabled={selected === null || submitted}>
          ▶ Verificar
        </button>
        {!submitted && (
          <button className="btn ghost" onClick={tryHint} disabled={revealedHints >= exercise.hints.length}>
            💡 Pista ({revealedHints}/{exercise.hints.length})
          </button>
        )}
        {submitted && selected !== exercise.correctIndex && (
          <button className="btn ghost" onClick={() => { setSubmitted(false); setSelected(null); }}>
            ↺ Intentar de nuevo
          </button>
        )}
      </div>

      {!submitted && Array.from({ length: revealedHints }).map((_, i) => (
        <div className="hint" key={i}>
          <div className="ico">💡</div>
          <div>
            <div className="label">Pista {i + 1}</div>
            <div>{exercise.hints[i]}</div>
          </div>
        </div>
      ))}

      {submitted && (
        selected === exercise.correctIndex ? (
          <div className="result ok">
            <div className="ico">✅</div>
            <div>
              <div className="title-line">¡Correcto!</div>
              <div className="sub">{exercise.explanation}</div>
            </div>
          </div>
        ) : (
          <div className="result ko">
            <div className="ico">❌</div>
            <div>
              <div className="title-line">No es esa.</div>
              <div className="sub">{exercise.explanation}</div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

function TestResults({ results }) {
  const allOk = results.every(r => r.ok);
  return <div className="tests">
    <div style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-light)', marginBottom: 8, fontWeight: 900, display:'flex', alignItems:'center', gap:8 }}>
      <span>Resultado de las pruebas</span>
      <span style={{
        background: allOk ? 'var(--green)' : 'var(--red)',
        color: '#fff', borderRadius: 999, padding: '2px 10px',
        fontSize: 11, letterSpacing: '0.06em'
      }}>{results.filter(r=>r.ok).length} / {results.length} OK</span>
    </div>
    {results.map((r, i) => <TestRow key={i} idx={i+1} result={r} />)}
  </div>;
}

function TestRow({ idx, result }) {
  const { test, ok, actual, errorLine, code } = result;
  const [open, setOpen] = useState(!ok);
  const hasInputs = test.inputs && test.inputs.length > 0;
  const errorExplanations = errorLine ? window.explainError(errorLine, code) : [];
  return (
    <div className={`test-card ${ok ? 'ok' : 'ko'}`}>
      <button className="test-card-head" onClick={() => setOpen(!open)}>
        <span className="test-badge">{ok ? '✓' : '✗'}</span>
        <span className="test-title">Prueba {idx}</span>
        <span className="test-status">{ok ? 'Pasó correctamente' : (errorLine ? 'Tu programa generó un error' : 'No coincide')}</span>
        <span className="test-toggle">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <div className="test-card-body">
          <div className="test-block">
            <div className="test-block-label">
              {hasInputs ? '⌨️ Datos que escribió el "usuario"' : '🤖 Esta prueba no necesita entradas'}
            </div>
            {hasInputs ? (
              <div className="test-block-content">
                {test.inputs.map((input, k) => (
                  <div key={k} className="test-input-line">
                    <span className="test-input-num">{k + 1}.</span>
                    <code>{input}</code>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="test-block">
            <div className="test-block-label">✅ Lo que tu programa <strong>debía</strong> mostrar</div>
            <pre className="test-block-content expected">{test.expected || '(sin salida)'}</pre>
          </div>

          <div className="test-block">
            <div className="test-block-label">{ok ? '👍 Lo que tu programa mostró' : '❌ Lo que tu programa mostró'}</div>
            <pre className={`test-block-content ${ok ? 'got-ok' : 'got-ko'}`}>{actual || '(sin salida)'}</pre>
          </div>

          {errorLine && (
            <div className="error-section">
              <div className="error-raw">
                <span className="error-raw-label">Mensaje técnico de Python:</span>
                <code>{errorLine}</code>
              </div>
              {errorExplanations.map((ex, i) => (
                <div key={i} className="error-explain">
                  <div className="error-explain-head">
                    <span className="error-explain-icon">{ex.icon}</span>
                    <span className="error-explain-title">{ex.title}</span>
                  </div>
                  <pre className="error-explain-body">{ex.body}</pre>
                </div>
              ))}
            </div>
          )}

          {!ok && !errorLine && <DiffExplanation expected={test.expected || ''} actual={actual || ''} />}
        </div>
      )}
    </div>
  );
}

function DiffExplanation({ expected, actual }) {
  // Give a friendly explanation of common diffs
  const hints = [];
  if (!actual) {
    hints.push('Tu programa no imprimió nada. ¿Usaste print() para mostrar el resultado?');
  } else if (actual.trim() === expected.trim() && actual !== expected) {
    hints.push('Tu salida tiene espacios o saltos de línea extra. La comparación es estricta.');
  } else {
    // Look for extra characters
    if (actual.includes('{') && !expected.includes('{')) {
      hints.push('Tu salida tiene llaves { } extra. Si querías un f-string, escribe f"texto {variable}" — las llaves van DENTRO de las comillas, no afuera de print().');
    }
    if (actual.includes("'") && !expected.includes("'")) {
      hints.push('Tu salida tiene comillas extra. Imprimiste el texto literal en vez del contenido de la variable.');
    }
    if (expected.split('\n').length !== actual.split('\n').length) {
      const expLines = expected.split('\n').length;
      const actLines = actual.split('\n').length;
      hints.push(`Se esperaba${expLines === 1 ? '' : 'n'} ${expLines} línea${expLines === 1 ? '' : 's'} de salida pero tu programa produjo ${actLines}. Revisa cuántos print() tienes.`);
    }
    // numeric difference
    if (/^-?\d+\.?\d*$/.test(expected.trim()) && /^-?\d+\.?\d*$/.test(actual.trim())) {
      const ev = parseFloat(expected), av = parseFloat(actual);
      if (Math.abs(ev - av) > 0) {
        hints.push(`El número difiere: esperado ${ev}, obtuviste ${av}. Revisa tus cálculos.`);
      }
    }
    if (expected.includes('.') && !actual.includes('.') && /\d/.test(actual)) {
      hints.push('El resultado esperado es un decimal (tiene punto). Quizás necesitas usar / en vez de // para no perder los decimales.');
    }
    if (!expected.includes('.') && actual.includes('.') && /\d/.test(expected)) {
      hints.push('El resultado esperado es un entero. Si usaste /, prueba con // (división entera) o convierte con int().');
    }
  }
  if (hints.length === 0) {
    hints.push('Compara letra a letra la salida esperada con la obtenida. Cualquier diferencia (mayúsculas, acentos, espacios) cuenta.');
  }
  return (
    <div className="diff-explain">
      <div className="diff-explain-label">🔍 Por qué falló</div>
      <ul>
        {hints.map((h, i) => <li key={i}>{h}</li>)}
      </ul>
    </div>
  );
}

function extractErrLine(output) {
  const err = output.find(o => o.type === 'err');
  if (!err) return null;
  return err.text;
}

// ============================================================
// MODULE VIEW
// ============================================================

function ModuleView({ module, moduleIdx, progress, onComplete, onSwitchModule }) {
  const items = useMemo(() => {
    const r = [];
    module.lessons.forEach((l, i) => r.push({ kind: 'lesson', idx: i, data: l }));
    module.exercises.forEach((e, i) => r.push({ kind: 'exercise', idx: i, data: e }));
    return r;
  }, [module]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const totalExercises = module.exercises.length;
  const doneEx = (progress.completed[module.id] || []).length;
  const pct = Math.round((doneEx / totalExercises) * 100);

  useEffect(() => { setCurrentIdx(0); }, [module.id]);

  const goPrevModule = () => moduleIdx > 0 && onSwitchModule(moduleIdx - 1);
  const goNextModule = () => moduleIdx < window.MODULES.length - 1 && onSwitchModule(moduleIdx + 1);

  const current = items[currentIdx];
  const isExercise = current && current.kind === 'exercise';
  const exerciseGlobalKey = isExercise ? `${module.id}-${current.idx}` : null;
  const isCompleted = isExercise && (progress.completed[module.id] || []).includes(current.idx);

  const handleComplete = () => {
    if (isExercise && !isCompleted) {
      onComplete(module.id, current.idx, current.data.kind);
      triggerXPBurst(current.data.kind === 'predict' ? '+10' : current.data.kind === 'fill' ? '+10' : '+15');
    }
  };

  return (
    <div>
      <ModuleSelector currentIdx={moduleIdx} progress={progress} onSwitch={onSwitchModule} />

      <div className="module-header">
        <div className="level-icon">{module.emoji}</div>
        <div>
          <div className="badge">Módulo {moduleIdx + 1} de {window.MODULES.length}</div>
          <h1>{module.name}</h1>
          <p>{module.tagline}</p>
        </div>
        <div className="progress-pill">{doneEx} / {totalExercises} ejercicios</div>
      </div>

      <div className="progress-bar"><div className="fill" style={{ width: `${pct}%` }} /></div>

      {/* Step navigator */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
        {items.map((it, i) => {
          const completed = it.kind === 'exercise' && (progress.completed[module.id] || []).includes(it.idx);
          let bg = 'var(--line)';
          if (i === currentIdx) bg = 'var(--blue)';
          else if (it.kind === 'lesson') bg = 'var(--green-pale)';
          else if (completed) bg = 'var(--green)';
          const color = (i === currentIdx || completed) ? '#fff' : 'var(--ink-light)';
          return (
            <button
              key={i}
              onClick={() => setCurrentIdx(i)}
              style={{
                background: bg, color,
                borderRadius: 10, padding: '6px 10px',
                fontSize: 12, fontWeight: 900,
                minWidth: 36, border: i === currentIdx ? '2px solid var(--blue-dark)' : '2px solid transparent'
              }}
              title={it.kind === 'lesson' ? `Lección: ${it.data.title}` : `Ejercicio ${it.idx + 1}: ${it.data.title}`}
            >
              {it.kind === 'lesson' ? '📖' : (completed ? '✓' : '⚙')} {it.kind === 'lesson' ? `L${it.idx + 1}` : `E${it.idx + 1}`}
            </button>
          );
        })}
      </div>

      {current && current.kind === 'lesson' && (
        <LessonCard lesson={current.data} idx={current.idx} total={module.lessons.length} />
      )}
      {current && current.kind === 'exercise' && (
        <ExerciseCard
          key={exerciseGlobalKey}
          exercise={current.data}
          idx={current.idx}
          total={module.exercises.length}
          onComplete={handleComplete}
        />
      )}

      <div className="row" style={{ marginTop: 18, justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <button className="btn ghost" onClick={() => {
          if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
          else goPrevModule();
        }} disabled={currentIdx === 0 && moduleIdx === 0}>
          ← {currentIdx === 0 ? 'Módulo anterior' : 'Anterior'}
        </button>
        <button className="btn" onClick={() => {
          if (currentIdx < items.length - 1) setCurrentIdx(currentIdx + 1);
          else goNextModule();
        }} disabled={currentIdx >= items.length - 1 && moduleIdx >= window.MODULES.length - 1}>
          {currentIdx >= items.length - 1 ? 'Próximo módulo' : 'Siguiente'} →
        </button>
      </div>
    </div>
  );
}

// Horizontal module pill nav — always visible, no matter the viewport
function ModuleSelector({ currentIdx, progress, onSwitch }) {
  const scrollerRef = useRef(null);

  useEffect(() => {
    // Center the active pill horizontally
    const el = scrollerRef.current;
    if (!el) return;
    const active = el.querySelector('.mod-pill.active');
    if (active) {
      const offset = active.offsetLeft - el.clientWidth / 2 + active.clientWidth / 2;
      el.scrollTo({ left: offset, behavior: 'smooth' });
    }
  }, [currentIdx]);

  return (
    <div className="mod-selector">
      <div className="mod-selector-label">Tu ruta</div>
      <div className="mod-scroller" ref={scrollerRef}>
        {window.MODULES.map((m, i) => {
          const done = (progress.completed[m.id] || []).length;
          const total = m.exercises.length;
          const completed = done >= total;
          let cls = 'mod-pill';
          if (i === currentIdx) cls += ' active';
          else if (completed) cls += ' done';
          return (
            <button key={m.id} className={cls} onClick={() => onSwitch(i)}>
              <span className="mod-pill-emoji">{m.emoji}</span>
              <span className="mod-pill-text">
                <span className="mod-pill-num">Mód. {i + 1}</span>
                <span className="mod-pill-name">{m.name}</span>
              </span>
              {completed && <span className="mod-pill-check">★</span>}
              {!completed && done > 0 && <span className="mod-pill-progress">{done}/{total}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LessonCard({ lesson, idx, total }) {
  return (
    <div className="lesson-card fade-in">
      <h2>
        <span className="pill">Lección {idx + 1} / {total}</span>
        {lesson.title}
      </h2>
      <p className="lede">Lee con calma y observa los ejemplos.</p>
      {lesson.body.map((node, i) => <LessonNode key={i} node={node} />)}
    </div>
  );
}

function ExerciseCard({ exercise, idx, total, onComplete }) {
  const tagClass = exercise.kind === 'fill' ? 'fill' : (exercise.kind === 'free' ? 'free' : 'fill');
  const tagText = exercise.kind === 'fill' ? 'Completar' : exercise.kind === 'free' ? 'Editor libre' : 'Predicción';
  return (
    <div className="exercise-card fade-in">
      <div className="ex-header">
        <div className="ex-num">{idx + 1}</div>
        <h3>{exercise.title}</h3>
        <div className={`ex-tag ${tagClass}`}>{tagText}</div>
      </div>
      <div className="statement">{exercise.statement}</div>
      {exercise.kind === 'fill' && <FillExercise exercise={exercise} onComplete={onComplete} />}
      {exercise.kind === 'free' && <FreeExercise exercise={exercise} onComplete={onComplete} />}
      {exercise.kind === 'predict' && <PredictExercise exercise={exercise} onComplete={onComplete} />}
    </div>
  );
}

function triggerXPBurst(text) {
  const div = document.createElement('div');
  div.className = 'xp-burst';
  div.innerHTML = `<div class="pop">${text} XP</div>`;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 800);
}

// ============================================================
// MAIN APP
// ============================================================

function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [moduleIdx, setModuleIdx] = useState(progress.currentModule || 0);
  const [welcomed, setWelcomed] = useState(localStorage.getItem('welcomed') === '1');

  useEffect(() => { saveProgress(progress); }, [progress]);

  const handleComplete = (moduleId, exerciseIdx, exKind) => {
    setProgress(prev => {
      const arr = new Set(prev.completed[moduleId] || []);
      const isNew = !arr.has(exerciseIdx);
      arr.add(exerciseIdx);
      const xpGain = exKind === 'free' ? 15 : 10;
      return {
        ...prev,
        completed: { ...prev.completed, [moduleId]: Array.from(arr) },
        xp: prev.xp + (isNew ? xpGain : 0),
      };
    });
  };

  const switchModule = (i) => {
    setModuleIdx(i);
    setProgress(prev => ({ ...prev, currentModule: i }));
  };

  if (!welcomed) {
    return <Welcome onStart={() => { localStorage.setItem('welcomed', '1'); setWelcomed(true); }} />;
  }

  const goHome = () => {
    localStorage.removeItem('welcomed');
    setWelcomed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentModule = window.MODULES[moduleIdx];

  return (
    <div>
      <TopBar progress={progress} onHome={goHome} />
      <div className="app">
        <aside className="sidebar">
          <h3>Ruta de aprendizaje</h3>
          <div className="module-list">
            {window.MODULES.map((m, i) => {
              const done = (progress.completed[m.id] || []).length;
              const total = m.exercises.length;
              const completed = done >= total;
              return (
                <button
                  key={m.id}
                  className={`module-item ${i === moduleIdx ? 'active' : ''} ${completed ? 'done' : ''}`}
                  onClick={() => switchModule(i)}
                >
                  <div className="num">{completed ? '★' : i + 1}</div>
                  <div className="label">
                    <div>{m.emoji} {m.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-light)', fontWeight: 700, marginTop: 2 }}>
                      {done}/{total} ejercicios
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: 24, padding: 14, background: '#fff', border: '2px solid var(--line)', borderRadius: 14, fontSize: 13, fontWeight: 700 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-light)', marginBottom: 6 }}>Reiniciar progreso</div>
            <button className="btn ghost" style={{ padding: '8px 14px', fontSize: 12 }} onClick={() => {
              if (confirm('¿Borrar todo el progreso?')) {
                localStorage.removeItem(STORAGE_KEY);
                localStorage.removeItem('welcomed');
                location.reload();
              }
            }}>Borrar progreso</button>
          </div>
        </aside>
        <main className="main">
          <ModuleView
            module={currentModule}
            moduleIdx={moduleIdx}
            progress={progress}
            onComplete={handleComplete}
            onSwitchModule={switchModule}
          />
        </main>
      </div>
    </div>
  );
}

function TopBar({ progress, onHome }) {
  return (
    <div className="topbar">
      <button className="brand" onClick={onHome} aria-label="Volver al inicio" type="button">
        <div className="brand-logo"><img src="assets/colibri.png" alt="" /></div>
        <div className="brand-text">
          <div className="brand-name">Chasquicode</div>
          <div className="brand-tagline">Paso a paso. Línea a línea.</div>
        </div>
      </button>
      <div className="stats">
        <div className="stat streak"><span className="icon">🔥</span>{progress.streak}</div>
        <div className="stat xp"><span className="icon">⭐</span>{progress.xp} XP</div>
        <div className="stat hearts"><span className="icon">❤️</span>{progress.hearts}</div>
      </div>
    </div>
  );
}

function Welcome({ onStart }) {
  return (
    <div>
      <TopBar progress={{ streak: 1, xp: 0, hearts: 5 }} onHome={() => {}} />
      <div className="welcome">
        <div className="mascot"><img src="assets/colibri.png" alt="Colibrí" /></div>
        <div className="welcome-kicker">Paso a paso. Línea a línea.</div>
        <h1>Bienvenido a Chasquicode</h1>
        <p>
          Aprende Python de cero. Cada módulo tiene una explicación con analogías cotidianas,
          y luego ejercicios para practicar — con pistas progresivas cuando te atasques.
        </p>
        <button className="btn" onClick={onStart} style={{ fontSize: 17, padding: '16px 32px' }}>
          ¡Empezar! 🚀
        </button>
        <div style={{ marginTop: 30, color: 'var(--ink-light)', fontSize: 14, fontWeight: 700 }}>
          10 módulos · ~45 ejercicios · proyecto final integrador · Python real en el navegador
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
