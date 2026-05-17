// ============== Python Runner (Skulpt) ==============
// Provides a single async function runPython(code, inputs, opts) that:
//  - Executes the Python code via Skulpt
//  - Feeds queued inputs to input() prompts
//  - Returns { output: [{type:'out'|'err'|'prompt', text}], success: bool, error?: str }

window.runPython = async function runPython(code, inputs = [], opts = {}) {
  if (!window.Sk) {
    return { output: [{ type: 'err', text: 'Python interpreter no cargado.' }], success: false, error: 'no Sk' };
  }

  const out = [];
  let inputQueue = inputs.slice();
  const maxIterations = opts.maxIterations || 10000;
  let iterations = 0;

  Sk.configure({
    output: (text) => {
      // Skulpt sends newline-terminated chunks; collect them
      if (text === '') return;
      out.push({ type: 'out', text });
    },
    inputfun: (promptText) => {
      // promptText is the string passed to input()
      if (promptText) out.push({ type: 'prompt', text: promptText });
      return new Promise((resolve, reject) => {
        if (inputQueue.length === 0) {
          reject(new Error('EOFInput: no more inputs queued'));
          return;
        }
        const value = inputQueue.shift();
        out.push({ type: 'stdin', text: String(value) });
        resolve(String(value));
      });
    },
    inputfunTakesPrompt: true,
    read: (filename) => {
      if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[filename] === undefined) {
        throw "File not found: '" + filename + "'";
      }
      return Sk.builtinFiles.files[filename];
    },
    execLimit: 5000,
    __future__: Sk.python3,
  });

  // Watch for infinite loops by counting ticks (best effort)
  // (Skulpt's own execLimit will eventually break us out.)

  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
    return { output: out, success: true };
  } catch (e) {
    const msg = e && e.toString ? e.toString() : String(e);
    // Format common error
    let nice = msg
      .replace(/^Sk\.builtin\./, '')
      .replace(/at <stdin>\.py line (\d+)/, 'en línea $1');
    out.push({ type: 'err', text: nice });
    return { output: out, success: false, error: nice };
  }
};

// Helper: normalize output for comparison
window.normalizeOutput = function (out) {
  // Concatenate "out" entries (what print produced), trim trailing whitespace
  return out
    .filter(o => o.type === 'out')
    .map(o => o.text)
    .join('')
    .replace(/\s+$/g, '')
    .replace(/\r/g, '');
};

// Helper: strip accents and lowercase for fuzzy comparison
window.fuzzyEqual = function (a, b) {
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  return norm(a) === norm(b);
};

// ============================================================
// Traductor pedagógico de errores Python
// Recibe el texto del error y el código fuente y devuelve un array
// de explicaciones específicas en español.
// ============================================================
window.explainError = function explainError(errorText, code) {
  const hints = [];
  if (!errorText) return hints;

  const lines = (code || '').split('\n');
  const lineMatch = errorText.match(/line\s+(\d+)/i) || errorText.match(/línea\s+(\d+)/i);
  const lineNum = lineMatch ? parseInt(lineMatch[1], 10) : null;
  const errLine = lineNum && lines[lineNum - 1] ? lines[lineNum - 1] : '';

  const errLow = errorText.toLowerCase();

  // ----- SyntaxError variants -----
  if (/syntaxerror|bad token|invalid syntax|t_op|unexpected token|eol while scanning/i.test(errorText)) {
    let matched = false;

    // input(...) o print(...) con texto sin comillas
    const callMatch = errLine.match(/\b(input|print)\s*\(([^)]*)\)/);
    if (callMatch) {
      const args = callMatch[2];
      // ¿hay texto que no parece ser una variable ni un string?
      // Detecta espacios y caracteres especiales sin comillas
      const looksLikeUnquotedText = args.trim() &&
        !/^["']/.test(args.trim()) &&
        !/^[a-zA-Z_]\w*\s*$/.test(args.trim()) &&  // no es solo un nombre
        !/^[a-zA-Z_]\w*\s*[,*+\-/\s]/.test(args.trim()) &&
        (/[\s¿?¡!.,:;áéíóúñ]/i.test(args) || /[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(args));

      if (looksLikeUnquotedText) {
        hints.push({
          icon: '💬',
          title: `El texto dentro de ${callMatch[1]}() debe ir entre comillas`,
          body: `En la línea ${lineNum}, escribiste:\n    ${errLine.trim()}\nPython lee las palabras sin comillas como nombres de variables. Para que sea un texto, encierra el mensaje entre comillas dobles "..." o simples '...':\n    ${callMatch[1]}("${args.trim()}")`
        });
        matched = true;
      }
    }

    // print "texto" (sin paréntesis, error de Python 2)
    if (!matched && /^\s*print\s+["']/.test(errLine)) {
      hints.push({
        icon: '🔧',
        title: 'En Python 3, print necesita paréntesis',
        body: `Escribe print("tu texto") en vez de print "tu texto". Los paréntesis son obligatorios.`
      });
      matched = true;
    }

    // Falta el : al final de if/while/for/def/else/elif
    if (!matched && /^\s*(if|elif|else|while|for|def)\b/.test(errLine) && !errLine.trim().endsWith(':')) {
      const kw = errLine.match(/^\s*(if|elif|else|while|for|def)\b/)[1];
      hints.push({
        icon: '🔚',
        title: `Falta el ":" al final del ${kw}`,
        body: `En la línea ${lineNum}, después de la condición/cabecera de "${kw}" debe ir dos puntos. Por ejemplo:\n    ${kw === 'else' ? 'else:' : kw + ' ... :'}`
      });
      matched = true;
    }

    // Comilla sin cerrar
    if (!matched && /eol while scanning|unterminated string/i.test(errorText)) {
      hints.push({
        icon: '"',
        title: 'Comilla sin cerrar',
        body: `En la línea ${lineNum}, abriste un texto con comilla pero olvidaste cerrarla. Toda comilla " que abre debe tener su pareja que cierra: "hola" no "hola.`
      });
      matched = true;
    }

    // Paréntesis desbalanceado
    if (!matched && errLine) {
      const open = (errLine.match(/\(/g) || []).length;
      const close = (errLine.match(/\)/g) || []).length;
      if (open !== close) {
        hints.push({
          icon: '( )',
          title: 'Paréntesis sin pareja',
          body: `En la línea ${lineNum}, los paréntesis no están balanceados. Tienes ${open} "(" abriendo y ${close} ")" cerrando. Cada "(" debe tener su ")".`
        });
        matched = true;
      }
    }

    // = vs == (igual vs comparar)
    if (!matched && /^\s*(if|elif|while)\b.*[^=!<>]=([^=]|$)/.test(errLine)) {
      hints.push({
        icon: '=',
        title: 'Usaste = (asignar) donde debías usar == (comparar)',
        body: `En "if/while" se COMPARA con == (doble igual). Un solo = sirve para guardar un valor en una variable. Ejemplo:\n    if edad == 18:`
      });
      matched = true;
    }

    if (!matched) {
      hints.push({
        icon: '⚠️',
        title: `Error de sintaxis${lineNum ? ` en la línea ${lineNum}` : ''}`,
        body: `Python no entendió tu código${errLine ? ':\n    ' + errLine.trim() : ''}\nRevisa: comillas balanceadas, paréntesis cerrados, dos puntos al final de if/while/def, e indentación correcta.`
      });
    }
    return hints;
  }

  // ----- NameError -----
  if (/nameerror.*not defined|name '\w+' is not defined/i.test(errorText)) {
    const nm = errorText.match(/['"]([\w]+)['"]\s+is\s+not\s+defined/i) || errorText.match(/name\s+'?(\w+)'?/i);
    const name = nm ? nm[1] : '?';
    if (['true', 'false', 'none'].includes(name.toLowerCase()) && /[a-z]/.test(name)) {
      hints.push({
        icon: '🆎',
        title: `En Python los booleanos se escriben con mayúscula`,
        body: `Escribiste "${name}". Los valores correctos en Python son True, False y None (con mayúscula inicial). Cambia "${name}" por "${name[0].toUpperCase() + name.slice(1).toLowerCase()}".`
      });
    } else if (/^[A-Z]/.test(name) && lines.some(l => l.toLowerCase().includes(name.toLowerCase()))) {
      hints.push({
        icon: '🔤',
        title: `Python distingue mayúsculas y minúsculas`,
        body: `La variable "${name}" no existe. Pero hay otra parecida en tu código — quizás tipeada con distinto uso de mayúsculas. Para Python, "Edad", "edad" y "EDAD" son tres variables DIFERENTES.`
      });
    } else {
      hints.push({
        icon: '❓',
        title: `La variable o función "${name}" no existe`,
        body: `Posibles causas:\n  • Aún no la has creado (asignándole un valor con =).\n  • Hay un error de tipeo (Python distingue mayúsculas).\n  • La usas antes de definirla.\n  • Olvidaste comillas y Python pensó que era una variable.`
      });
    }
    return hints;
  }

  // ----- TypeError mezcla str/int -----
  if (/typeerror.*unsupported operand|can only concatenate|cannot concatenate.*str.*int|cannot concatenate.*int.*str|must be str, not int|must be int, not str/i.test(errorText)) {
    hints.push({
      icon: '🔀',
      title: 'Estás mezclando texto (str) con números (int/float)',
      body: `Python no permite hacer "5" + 3. Si quieres usar un input() como número:\n  • Para entero: int(input("..."))\n  • Para decimal: float(input("..."))\n\nSi quieres unir texto y números en print, sepáralos con coma: print("Tu edad es:", edad).`
    });
    return hints;
  }

  // ----- ValueError invalid literal -----
  if (/valueerror.*invalid literal/i.test(errorText)) {
    const valMatch = errorText.match(/base \d+:\s*'([^']*)'/);
    const val = valMatch ? valMatch[1] : 'el texto ingresado';
    hints.push({
      icon: '🔢',
      title: 'No se puede convertir ese texto a número',
      body: `Intentaste hacer int(...) o float(...) con "${val}", pero no es un número válido.\n\nPara evitar este error, valida la entrada con try/except:\n    try:\n        n = int(input("..."))\n    except:\n        print("Error: no es un número")`
    });
    return hints;
  }

  // ----- IndentationError -----
  if (/indentationerror|unexpected indent|expected an indented block/i.test(errorText)) {
    hints.push({
      icon: '⇥',
      title: 'Indentación incorrecta',
      body: `Después de if, else, while, for o def, las líneas que pertenecen al bloque DEBEN tener 4 espacios al inicio. Y todas las líneas del MISMO bloque deben tener la MISMA cantidad de espacios.\n\nEjemplo correcto:\n    if edad >= 18:\n        print("Mayor")\n        print("Adulto")`
    });
    return hints;
  }

  // ----- ZeroDivisionError -----
  if (/zerodivisionerror|division by zero/i.test(errorText)) {
    hints.push({
      icon: '➗',
      title: 'División por cero',
      body: `Intentaste dividir por 0. Verifica que el divisor no sea cero antes de la operación, especialmente si viene del usuario:\n    if divisor != 0:\n        resultado = a / divisor`
    });
    return hints;
  }

  // ----- EOFError / no more inputs -----
  if (/eoferror|no more inputs|eofinput/i.test(errorText)) {
    hints.push({
      icon: '⏹',
      title: 'Tu programa pidió más datos de los esperados',
      body: `Probablemente tienes un while que nunca termina, o llamas a input() de más. Revisa la condición de tus ciclos: alguna variable debe cambiar adentro para que la condición eventualmente sea falsa.`
    });
    return hints;
  }

  // ----- AttributeError -----
  if (/attributeerror/i.test(errorText)) {
    hints.push({
      icon: '🔧',
      title: 'Esa operación no existe para ese tipo de dato',
      body: `Intentaste hacer algo que no aplica al tipo de variable. Revisa el tipo de tu variable (¿es str, int, float?) y consulta qué operaciones permite.`
    });
    return hints;
  }

  // Genérico
  hints.push({
    icon: '⚠️',
    title: 'Tu programa generó un error',
    body: `Mensaje técnico:\n${errorText}\n\nRevisa la línea mencionada y compara con los ejemplos de la lección.`
  });
  return hints;
};
