// ============================================================
// CONTENIDO — Lecciones y Ejercicios
// Estructura de cada módulo:
//   { id, name, emoji, tagline, lessons: [...], exercises: [...] }
// Tipos de nodo en lecciones: 'p', 'analogy', 'code', 'vars',
//   'flow', 'trace', 'note', 'twocol'
// Tipos de ejercicio: 'fill' (rellenar huecos), 'free' (editor libre),
//   'predict' (predecir salida)
// ============================================================

window.MODULES = [
  // ========================================================
  // M1 — DIAGRAMAS DE FLUJO Y ALGORITMOS
  // ========================================================
  {
    id: 'flowcharts',
    name: 'Algoritmos y Diagramas de Flujo',
    emoji: '🗺️',
    tagline: 'Cómo dibujamos la solución antes de programar',
    lessons: [
      {
        title: '¿Qué es un algoritmo?',
        body: [
          { type: 'p', text: 'Un **algoritmo** es una secuencia ordenada de pasos, sin ambigüedad, que resuelve un problema en un tiempo finito.' },
          { type: 'analogy', icon: '🍳', title: 'Como una receta',
            text: 'Una receta de cocina es un algoritmo: tiene ingredientes (entradas), pasos (instrucciones) y un plato (salida). Si la sigues bien, siempre obtienes el mismo resultado.' },
          { type: 'p', text: 'Todo algoritmo tiene 3 partes:' },
          { type: 'flow', steps: [
            { kind: 'io', text: 'ENTRADAS (datos)' },
            { kind: 'proc', text: 'INSTRUCCIONES (proceso)' },
            { kind: 'io', text: 'SALIDAS (resultado)' },
          ] },
        ]
      },
      {
        title: 'Símbolos de un diagrama de flujo',
        body: [
          { type: 'p', text: 'Para dibujar un algoritmo usamos figuras estandarizadas (norma **ISO 5807**):' },
          { type: 'flow-legend' },
          { type: 'note', text: 'Cada diagrama tiene UN inicio y UN fin. Las flechas indican el flujo del programa.' },
        ]
      },
      {
        title: 'Ejemplo: pedido en una cafetería',
        body: [
          { type: 'p', text: 'Un cliente pide cafés en la cafetería Sabor Andino. Cada **americano** cuesta **$2500** y cada **cappuccino** cuesta **$4500**. Vamos a calcular el total.' },
          { type: 'flow', steps: [
            { kind: 'start', text: 'Inicio' },
            { kind: 'io', text: '"Ingrese cantidad de americanos:"' },
            { kind: 'io', text: 'cant_am' },
            { kind: 'io', text: '"Ingrese cantidad de cappuccinos:"' },
            { kind: 'io', text: 'cant_ca' },
            { kind: 'proc', text: 'pago_am = cant_am * 2500' },
            { kind: 'proc', text: 'pago_ca = cant_ca * 4500' },
            { kind: 'proc', text: 'total = pago_am + pago_ca' },
            { kind: 'io', text: '"Total a pagar:", total' },
            { kind: 'end', text: 'Fin' },
          ] },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Sigue el flujo paso a paso',
        statement: 'Si el cliente pide 3 americanos y 2 cappuccinos, ¿cuál es el total que muestra el algoritmo?',
        choices: ['$14500', '$16500', '$18500', '$20500'],
        correctIndex: 1,
        explanation: '3 × $2500 = $7500 (americanos) + 2 × $4500 = $9000 (cappuccinos) = $16500.',
        hints: [
          'Calcula primero el pago de los americanos: cant_am × 2500.',
          'Luego el pago de los cappuccinos: cant_ca × 4500.',
          'Suma ambos: $7500 + $9000 = $16500.'
        ],
      },
      {
        kind: 'predict',
        title: 'Identifica el símbolo correcto',
        statement: '¿Qué símbolo de diagrama de flujo usarías para pedirle al usuario su edad?',
        choices: ['Óvalo (inicio/fin)', 'Paralelogramo (entrada/salida)', 'Rectángulo (proceso)', 'Rombo (decisión)'],
        correctIndex: 1,
        explanation: 'El paralelogramo representa entrada o salida de datos. Las solicitudes al usuario y las salidas en pantalla usan este símbolo.',
        hints: [
          'Pensemos: ¿estamos haciendo un cálculo, una decisión, o leyendo un dato?',
          'Cuando el usuario INGRESA información, no es proceso ni decisión.',
          'Entrada/Salida → paralelogramo.'
        ],
      }
    ]
  },

  // ========================================================
  // M2 — VARIABLES Y TIPOS DE DATOS
  // ========================================================
  {
    id: 'variables',
    name: 'Variables y Tipos de Datos',
    emoji: '📦',
    tagline: 'Cajas con nombre para guardar información',
    lessons: [
      {
        title: '¿Qué es una variable?',
        body: [
          { type: 'p', text: 'Una **variable** es un lugar en la memoria del computador donde guardamos datos. Imagínala como una **caja con etiqueta**.' },
          { type: 'analogy', icon: '🏷️', title: 'Como una caja etiquetada',
            text: 'La caja tiene un nombre afuera (el identificador) y un contenido adentro (el valor). Cuando dices "edad", el computador busca la caja con esa etiqueta y revisa qué tiene dentro.' },
          { type: 'vars', items: [
            { name: 'edad', value: '20', type: 'int' },
            { name: 'nombre', value: '"Ana"', type: 'str' },
            { name: 'altura', value: '1.65', type: 'float' },
            { name: 'estudiante', value: 'True', type: 'bool' },
          ] },
        ]
      },
      {
        title: 'Reglas para nombrar variables',
        body: [
          { type: 'p', text: 'Los nombres deben **representar** lo que guardan. Pueden contener letras, números y guión bajo, pero deben **empezar con letra o _**.' },
          { type: 'twocol', left: { title: '✅ Correctos', items: ['edad', 'nombre_mascota', 'velocidadMax', '_temperatura'] },
                            right: { title: '❌ Incorrectos', items: ['23peso (empieza con número)', '#nombre (carácter inválido)', 'tiempo.12 (tiene punto)', 'for (palabra reservada)'] } },
          { type: 'note', text: 'Python distingue mayúsculas: peso, Peso y PESO son TRES variables distintas.' },
        ]
      },
      {
        title: 'Tipos de datos en Python',
        body: [
          { type: 'p', text: 'Cada variable guarda un **tipo** específico de dato:' },
          { type: 'typetable' },
          { type: 'code', text: 'edad = 20            # int — entero\naltura = 1.65        # float — decimal (con punto)\nnombre = "Ana"       # str — texto entre comillas\nactivo = True        # bool — True o False' },
          { type: 'analogy', icon: '🥤', title: 'Tipos como envases',
            text: 'Un vaso para líquidos, un plato para sólidos, un tazón para sopa. Cada tipo de dato tiene su "envase" adecuado. No puedes guardar un texto en una variable que espera un número… o sí podrías, pero te traerá problemas después.' },
        ]
      },
      {
        title: 'Asignación: dar valor a una variable',
        body: [
          { type: 'p', text: 'El símbolo `=` significa **"guarda esto en"**. NO es "igual a". El lado derecho se calcula y el resultado va a la variable del lado izquierdo.' },
          { type: 'code', text: 'x = 10           # x ahora vale 10\ny = x + 30       # y ahora vale 40\nx = 30           # x cambia a 30 (perdió el 10)\nx = x * 2        # x ahora vale 60 (30 × 2)' },
          { type: 'analogy', icon: '➡️', title: 'La flecha',
            text: 'Lee "=" como una flecha hacia la izquierda: x ← 10. Primero se calcula lo de la derecha y luego viaja a la caja de la izquierda.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Tu primera variable',
        statement: 'Crea una variable llamada edad que guarde el número 20, y luego muéstrala con print.',
        template: 'edad = ___1___\nprint(edad)',
        blanks: [{ id: 1, placeholder: 'tu valor', solutions: ['20'], hint: 'Solo el número, sin comillas.' }],
        tests: [{ inputs: [], expected: '20' }],
        hints: [
          'Las variables se crean asignando un valor con el símbolo =.',
          'Los números enteros se escriben directamente, sin comillas.',
          'La respuesta es: edad = 20'
        ],
      },
      {
        kind: 'fill',
        title: 'Variable de texto',
        statement: 'Crea una variable nombre que guarde tu nombre (usa "Ana") y muéstrala.',
        template: 'nombre = ___1___\nprint(nombre)',
        blanks: [{ id: 1, placeholder: 'tu texto', solutions: ['"Ana"', "'Ana'"], hint: 'Los textos van entre comillas: "..."' }],
        tests: [{ inputs: [], expected: 'Ana' }],
        hints: [
          'Recuerda: los textos (strings) van entre comillas.',
          'Puedes usar comillas dobles "..." o simples \'...\'.',
          'La respuesta es: nombre = "Ana"'
        ],
      },
      {
        kind: 'fill',
        title: 'Variable decimal',
        statement: 'Guarda en altura el valor 1.65 (en metros) y muéstrala.',
        template: 'altura = ___1___\nprint(altura)',
        blanks: [{ id: 1, placeholder: 'decimal', solutions: ['1.65'], hint: 'En programación los decimales usan PUNTO, no coma.' }],
        tests: [{ inputs: [], expected: '1.65' }],
        hints: [
          'Los decimales en Python se escriben con punto, no con coma.',
          'Ejemplo: 3.14, 2.5, 0.5.',
          'La respuesta es: altura = 1.65'
        ],
      },
      {
        kind: 'free',
        title: 'Reasignación',
        statement: 'Crea una variable x con valor 5. Luego duplícala (multiplícala por 2) y muestra el resultado final.',
        starter: '# 1) Crea x con valor 5\nx = 5\n# 2) Duplica x\n___\n# 3) Muestra x\n___',
        tests: [{ inputs: [], expected: '10' }],
        hints: [
          'Puedes hacer x = x * 2: se calcula lo de la derecha primero.',
          'Usa print(x) para mostrar la variable.',
          'Solución: x = x * 2  y luego  print(x)'
        ],
      }
    ]
  },

  // ========================================================
  // M3 — ENTRADA/SALIDA (print, input)
  // ========================================================
  {
    id: 'io',
    name: 'Entrada y Salida',
    emoji: '⌨️',
    tagline: 'Conversar con el usuario: leer y mostrar datos',
    lessons: [
      {
        title: 'print(): mostrar mensajes',
        body: [
          { type: 'p', text: 'La función **print()** muestra texto, números o el contenido de variables en la consola.' },
          { type: 'code', text: 'print("Hola mundo")\nprint(74)\nprint(45.89)' },
          { type: 'p', text: 'Para mostrar **varios elementos** los separamos con comas:' },
          { type: 'code', text: 'edad = 24\nprint("La edad es:", edad)\n# Salida: La edad es: 24' },
          { type: 'p', text: 'También existen los **f-strings** (texto formateado) con `f"..."` y `{variable}` adentro:' },
          { type: 'code', text: 'edad = 24\nprint(f"La edad es: {edad}")\n# Salida: La edad es: 24' },
        ]
      },
      {
        title: 'input(): pedir datos al usuario',
        body: [
          { type: 'p', text: '**input()** muestra un mensaje y espera que el usuario escriba algo. Lo que escribe se guarda en una variable.' },
          { type: 'code', text: 'nombre = input("¿Cómo te llamas? ")\nprint("Hola,", nombre)' },
          { type: 'analogy', icon: '📞', title: 'Como una llamada',
            text: 'input() es como hacer una pregunta y esperar la respuesta. El programa se pausa hasta que el usuario contesta.' },
          { type: 'note', text: '⚠️ MUY IMPORTANTE: input() SIEMPRE devuelve TEXTO (str). Si necesitas un número, debes convertirlo con int() o float().' },
          { type: 'code', text: 'edad = int(input("Tu edad: "))    # convierte a entero\naltura = float(input("Altura: ")) # convierte a decimal' },
        ]
      },
      {
        title: 'Leer → calcular → mostrar',
        body: [
          { type: 'p', text: 'El patrón más común en cualquier programa es **leer datos**, **hacer un cálculo**, y **mostrar el resultado**. Combinamos `input()`, los operadores aritméticos básicos (`+`, `-`, `*`, `/`) y `print()`.' },
          { type: 'code', text: '# 1) LEER: pide los datos al usuario\nbase = float(input("Precio base: "))\ncant = int(input("Cantidad: "))\n\n# 2) CALCULAR: opera con las variables\ntotal = base * cant\n\n# 3) MOSTRAR: muestra el resultado\nprint("Total a pagar:", total)' },
          { type: 'p', text: 'También puedes hacer el cálculo **directamente dentro de print()**, sin usar una variable intermedia:' },
          { type: 'code', text: 'edad = int(input("Tu edad: "))\nprint("El doble es:", edad * 2)\nprint("En 10 años tendrás:", edad + 10)' },
          { type: 'note', text: 'Los operadores `+`, `-`, `*`, `/` ya los conoces de matemáticas. En el próximo módulo veremos otros más (`//`, `%`, `**`) y reglas de prioridad.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Saludo personalizado',
        statement: 'Pide al usuario su nombre y muestra "Hola, <nombre>".',
        template: 'nombre = input(___1___)\nprint(___2___, nombre)',
        blanks: [
          { id: 1, placeholder: 'mensaje', solutions: ['"Tu nombre: "', '"Nombre: "', '""', '"¿Cómo te llamas? "'], hint: 'Cualquier texto entre comillas sirve. Se puede dejar vacío "".', accept: 'any' },
          { id: 2, placeholder: '"Hola,"', solutions: ['"Hola,"', "'Hola,'", '"Hola"', "'Hola'"], hint: 'Texto entre comillas.', accept: 'any' },
        ],
        tests: [{ inputs: ['Ana'], expected: 'Hola, Ana' }],
        hints: [
          'input() recibe un texto que se muestra al usuario.',
          'Para mostrar varias cosas separadas usa print(a, b).',
          'Solución típica: nombre = input("Tu nombre: ") ; print("Hola,", nombre)'
        ],
      },
      {
        kind: 'free',
        title: 'Triple de la edad',
        statement: 'Pide la edad del usuario (un entero) y muestra "El triple es: <resultado>".',
        starter: 'edad = int(input("Ingresa tu edad: "))\n# Calcula y muestra el triple\n___',
        tests: [
          { inputs: ['10'], expected: 'El triple es: 30' },
          { inputs: ['7'], expected: 'El triple es: 21' },
        ],
        hints: [
          'Multiplica edad por 3 y guárdalo en una variable.',
          'Usa print con varios argumentos: print("texto:", numero).',
          'print("El triple es:", edad * 3)'
        ],
      },
      {
        kind: 'free',
        title: 'Tienda de café — gramos a kilos',
        statement: 'La tienda Sabor Andino vende café a granel en bolsas de 75 gramos. Pide la cantidad de bolsas y muestra cuántos kilos son en total (1 kg = 1000 g).',
        starter: 'bolsas = int(input("Cantidad de bolsas: "))\n# Cada bolsa = 75 g, 1 kg = 1000 g\n___',
        tests: [
          { inputs: ['40'], expected: '3.0' },
          { inputs: ['80'], expected: '6.0' },
        ],
        hints: [
          'Gramos totales = bolsas × 75.',
          'Kilos = gramos / 1000.',
          'print(bolsas * 75 / 1000)'
        ],
      },
      {
        kind: 'free',
        title: 'Delivery — cobro base + distancia',
        statement: 'Una app de delivery cobra una tarifa **base** más una tarifa por **kilómetro** recorrido. Pide la base, los km y la tarifa por km (todos decimales) y muestra el costo total: costo = base + km × tarifa.',
        starter: 'base = float(input("Tarifa base: "))\nkm = float(input("Distancia (km): "))\ntarifa = float(input("Tarifa por km: "))\n___',
        tests: [
          { inputs: ['1500', '4', '350'], expected: '2900.0' },
          { inputs: ['1000', '2.5', '500'], expected: '2250.0' },
        ],
        hints: [
          'Aplica la fórmula: costo = base + km * tarifa.',
          'Guarda el resultado en una variable y luego imprímelo con print.',
          'costo = base + km * tarifa\nprint(costo)'
        ],
      }
    ]
  },

  // ========================================================
  // M4 — OPERADORES Y EXPRESIONES
  // ========================================================
  {
    id: 'operators',
    name: 'Operadores y Expresiones',
    emoji: '➗',
    tagline: 'Calcular, comparar y combinar valores',
    lessons: [
      {
        title: 'Operadores aritméticos',
        body: [
          { type: 'p', text: 'Sirven para hacer cuentas con números:' },
          { type: 'opstable', kind: 'arith' },
          { type: 'code', text: '7 + 2     # 9   suma\n7 - 2     # 5   resta\n7 * 2     # 14  multiplicación\n7 / 2     # 3.5 división (resultado decimal)\n7 // 2    # 3   división entera (descarta decimales)\n7 % 2     # 1   módulo (resto de la división)\n7 ** 2    # 49  potencia' },
          { type: 'note', text: 'Recuerda el orden: 1) paréntesis, 2) potencia **, 3) *, /, //, %, 4) +, -. De igual prioridad: izquierda a derecha.' },
        ]
      },
      {
        title: 'Operadores relacionales (comparación)',
        body: [
          { type: 'p', text: 'Comparan dos valores y devuelven **True** o **False**:' },
          { type: 'opstable', kind: 'rel' },
          { type: 'code', text: 'a = 5\nb = 3\nprint(a > b)     # True (5 es mayor que 3)\nprint(a == b)    # False (5 NO es igual a 3)\nprint(a != b)    # True (5 SÍ es distinto a 3)' },
          { type: 'note', text: '⚠️ Cuidado: == es para COMPARAR; = es para ASIGNAR. Son distintos.' },
        ]
      },
      {
        title: 'Operadores lógicos',
        body: [
          { type: 'p', text: 'Combinan condiciones booleanas:' },
          { type: 'opstable', kind: 'logic' },
          { type: 'code', text: 'edad = 20\ningresos = 1200000\n\n# Para tributar: ser mayor de 18 Y ganar 1M o más\nprint(edad >= 18 and ingresos >= 1000000)   # True' },
          { type: 'analogy', icon: '🚪', title: 'and = todas las llaves',
            text: '"and" es como una puerta con dos cerraduras: necesitas TODAS las llaves (todas verdaderas). "or" es como una puerta con dos llaves alternativas: con UNA basta.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Resuelve la expresión',
        statement: '¿Cuál es el resultado de 7 + 3 * 2 en Python?',
        choices: ['20', '13', '17', '12'],
        correctIndex: 1,
        explanation: 'La multiplicación tiene mayor prioridad que la suma: 3*2 = 6, luego 7+6 = 13.',
        hints: ['Recuerda el orden de las operaciones.', 'La multiplicación se hace ANTES que la suma.', '3 * 2 = 6, y 7 + 6 = 13']
      },
      {
        kind: 'predict',
        title: 'Módulo: resto de la división',
        statement: '¿Cuál es el resultado de 17 % 5?',
        choices: ['3', '2', '3.4', '0'],
        correctIndex: 1,
        explanation: '17 entre 5 da 3 con resto 2. El operador % devuelve el RESTO.',
        hints: ['% devuelve el resto, no el cociente.', '17 dividido entre 5 es 3, con sobrante de 2.', 'El resultado es 2.']
      },
      {
        kind: 'predict',
        title: 'División entera vs normal',
        statement: '¿Cuál es el resultado de 17 // 5?',
        choices: ['3.4', '3', '2', '17.5'],
        correctIndex: 1,
        explanation: '// es la división entera: descarta los decimales del cociente. 17 // 5 = 3.',
        hints: ['// se llama "división entera".', 'Descarta los decimales del resultado.', '17 / 5 sería 3.4, pero 17 // 5 = 3']
      },
      {
        kind: 'free',
        title: 'Festival de música — venta de entradas',
        statement: 'Un festival vende entradas Generales a $8500 y entradas VIP a $25000. Pide la cantidad de cada tipo y muestra la recaudación total.',
        starter: 'gen = int(input("Generales: "))\nvip = int(input("VIP: "))\n# Calcula el total recaudado y muéstralo\n___',
        tests: [
          { inputs: ['10', '3'], expected: '160000' },
          { inputs: ['0', '5'], expected: '125000' },
          { inputs: ['20', '0'], expected: '170000' },
        ],
        hints: [
          'Recaudación generales = gen × 8500.',
          'Recaudación VIP = vip × 25000.',
          'total = gen * 8500 + vip * 25000\nprint(total)'
        ],
      },
      {
        kind: 'free',
        title: 'Cargador eléctrico — cobro por minuto',
        statement: 'Una estación de carga para autos eléctricos cobra $80 por cada minuto enchufado. Pide la hora y minuto de inicio y de término de la carga (mismo día) y muestra el cobro total.',
        starter: 'h1 = int(input("Hora inicio: "))\nm1 = int(input("Min inicio: "))\nh2 = int(input("Hora término: "))\nm2 = int(input("Min término: "))\n# Calcula minutos totales y el cobro a $80/min\n___',
        tests: [
          { inputs: ['10', '0', '11', '0'], expected: '4800' },
          { inputs: ['8', '30', '10', '0'], expected: '7200' },
        ],
        hints: [
          'Minutos totales = (h2*60 + m2) - (h1*60 + m1).',
          'Cobro = minutos × 80.',
          'mins = (h2 - h1) * 60 + (m2 - m1)\nprint(mins * 80)'
        ],
      }
    ]
  },

  // ========================================================
  // M5 — ESTRUCTURAS SELECTIVAS SIMPLES (if)
  // ========================================================
  {
    id: 'if-simple',
    name: 'Condicionales Simples (if)',
    emoji: '🚦',
    tagline: 'Tomar decisiones: hacer algo SOLO si una condición se cumple',
    lessons: [
      {
        title: 'La estructura if',
        body: [
          { type: 'p', text: 'Un **if** ejecuta un bloque de código **solo si** una condición es verdadera. Si es falsa, salta ese bloque.' },
          { type: 'analogy', icon: '☔', title: 'Como un paraguas',
            text: '"SI está lloviendo → toma el paraguas". Si no llueve, no haces nada con el paraguas. La acción depende de la condición.' },
          { type: 'code', text: 'edad = 20\nif edad >= 18:\n    print("Eres mayor de edad")\nprint("Fin del programa")' },
          { type: 'note', text: '⚠️ Detalles clave: después del if va la condición y DOS PUNTOS (:). El bloque interior va INDENTADO (4 espacios).' },
        ]
      },
      {
        title: 'Indentación: la regla de oro de Python',
        body: [
          { type: 'p', text: 'Python usa la **indentación** (espacios al inicio de la línea) para saber qué pertenece a cada bloque.' },
          { type: 'code', text: 'if x > 10:\n    print("grande")     # ESTAS dos líneas\n    print("muy grande")  # pertenecen al if\nprint("siempre se muestra")  # esta línea NO depende del if' },
          { type: 'analogy', icon: '📋', title: 'Como una lista con sangría',
            text: 'Imagina una lista de tareas con sub-tareas. Las sub-tareas están más a la derecha. En Python, lo "más adentro" es lo que se hace dentro del if.' },
        ]
      },
      {
        title: 'if anidados',
        body: [
          { type: 'p', text: 'Un if puede contener otro if. Esto permite condiciones más finas:' },
          { type: 'code', text: 'x = int(input())\nif x < 20:\n    print("Menor que 20")\n    if x < 10:\n        print("También menor que 10")' },
          { type: 'p', text: 'Aquí, si x = 5 imprime AMBAS líneas. Si x = 15, solo la primera. Si x = 50, ninguna.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Mayor de edad',
        statement: 'Si la edad ingresada es 18 o más, muestra "Mayor de edad".',
        template: 'edad = int(input())\nif ___1___:\n    print("Mayor de edad")',
        blanks: [{ id: 1, placeholder: 'condición', solutions: ['edad >= 18', 'edad>=18', '18 <= edad'], hint: 'Usa el operador >=.' }],
        tests: [
          { inputs: ['20'], expected: 'Mayor de edad' },
          { inputs: ['18'], expected: 'Mayor de edad' },
          { inputs: ['17'], expected: '' },
        ],
        hints: ['Necesitas una comparación.', 'El operador "mayor o igual" es >=.', 'edad >= 18']
      },
      {
        kind: 'fill',
        title: 'Comparación encadenada — batería óptima del dron',
        statement: 'Un dron solo puede volar de forma óptima cuando su batería está entre 30% y 90% (inclusive). Si está en ese rango, muestra "Vuelo óptimo".',
        template: 'b = float(input())\nif ___1___ <= b <= ___2___:\n    print("Vuelo óptimo")',
        blanks: [
          { id: 1, placeholder: 'mín', solutions: ['30'], hint: 'Batería mínima permitida.' },
          { id: 2, placeholder: 'máx', solutions: ['90'], hint: 'Batería máxima permitida.' },
        ],
        tests: [
          { inputs: ['55'], expected: 'Vuelo óptimo' },
          { inputs: ['90'], expected: 'Vuelo óptimo' },
          { inputs: ['95'], expected: '' },
          { inputs: ['20'], expected: '' },
        ],
        hints: [
          'Python permite escribir min <= variable <= max.',
          'El mínimo es 30 y el máximo 90.',
          'if 30 <= b <= 90:'
        ]
      },
      {
        kind: 'free',
        title: 'Inscripción a torneo de e-sports',
        statement: 'Para inscribirse a un torneo de videojuegos, la edad mínima es 13 años. Si la persona puede inscribirse, muestra "Inscripción permitida". Si además es mayor o igual a 18, muestra "Categoría: Adulto $12000". Si está entre 13 y 17 muestra "Categoría: Junior $6000". (No uses else, solo if anidados).',
        starter: 'edad = int(input("Edad: "))\nif ___:\n    print("Inscripción permitida")\n    # Si es mayor o igual a 18, paga 12000\n    if ___:\n        print(___)\n    # Si NO es mayor de 18 pero pasó la primera condición, paga 6000\n    if ___:\n        print(___)\n',
        tests: [
          { inputs: ['22'], expected: 'Inscripción permitida\nCategoría: Adulto $12000' },
          { inputs: ['15'], expected: 'Inscripción permitida\nCategoría: Junior $6000' },
        ],
        hints: [
          'El primer if filtra por edad >= 13.',
          'Adentro, otro if con edad >= 18 imprime el precio adulto.',
          'Y otro if con edad < 18 imprime el precio junior.'
        ]
      }
    ]
  },

  // ========================================================
  // M6 — IF / ELSE / ELIF
  // ========================================================
  {
    id: 'if-else',
    name: 'Condicionales Dobles y Múltiples',
    emoji: '🍴',
    tagline: 'Caminos alternativos: si NO se cumple, haz otra cosa',
    lessons: [
      {
        title: 'if-else: dos caminos',
        body: [
          { type: 'p', text: '**else** se ejecuta cuando la condición del if es FALSA. Es como decir "en caso contrario...".' },
          { type: 'code', text: 'numero = int(input())\nif numero > 2:\n    print("Mayor que 2")\nelse:\n    print("Menor o igual que 2")' },
          { type: 'analogy', icon: '🚧', title: 'Una bifurcación',
            text: 'Como un camino que se divide: si la condición es verdadera tomas el camino del "if"; si es falsa, tomas el camino del "else". SIEMPRE se toma uno, nunca ambos.' },
        ]
      },
      {
        title: 'elif: múltiples caminos',
        body: [
          { type: 'p', text: '**elif** (else-if) permite encadenar varias condiciones. Python prueba cada una en orden y ejecuta la PRIMERA verdadera.' },
          { type: 'code', text: 'x = int(input())\nif x < 2:\n    print("Pequeño")\nelif x < 10:\n    print("Mediano")\nelse:\n    print("Grande")' },
          { type: 'analogy', icon: '🎚️', title: 'Como un menú escalonado',
            text: 'Imagina un termostato: si hace MUY frío enciende calefacción fuerte; SINO si hace algo de frío, calefacción suave; SINO, no haga nada. Solo se aplica UNA regla.' },
          { type: 'note', text: 'El bloque else final es opcional. Si ningún elif coincide y no hay else, no se hace nada.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Par o impar',
        statement: 'Pide un entero. Si es par (resto al dividir por 2 = 0) muestra "Par"; si no, "Impar".',
        template: 'n = int(input())\nif n % 2 == ___1___:\n    print(___2___)\nelse:\n    print(___3___)',
        blanks: [
          { id: 1, solutions: ['0'], hint: 'Un número par tiene resto 0 al dividir por 2.' },
          { id: 2, solutions: ['"Par"', "'Par'"], hint: 'El texto a mostrar si es par.', accept: 'any' },
          { id: 3, solutions: ['"Impar"', "'Impar'"], hint: 'El texto si no es par.', accept: 'any' },
        ],
        tests: [
          { inputs: ['4'], expected: 'Par' },
          { inputs: ['7'], expected: 'Impar' },
          { inputs: ['0'], expected: 'Par' },
        ],
        hints: ['Usa el operador % para obtener el resto.', 'Un par tiene n % 2 igual a 0.', 'if n % 2 == 0: print("Par") else: print("Impar")']
      },
      {
        kind: 'fill',
        title: 'Mes del año',
        statement: 'Pide un número del 1 al 12 y muestra el nombre del mes. Si está fuera de rango, muestra "Mes inválido".',
        template: 'm = int(input())\nif m == 1:\n    print("Enero")\nelif m == 2:\n    print("Febrero")\nelif m == 3:\n    print(___1___)\nelif m == 4:\n    print("Abril")\nelif m == 5:\n    print("Mayo")\nelif m == 6:\n    print("Junio")\nelif m == 7:\n    print("Julio")\nelif m == 8:\n    print("Agosto")\nelif m == 9:\n    print("Septiembre")\nelif m == 10:\n    print("Octubre")\nelif m == 11:\n    print("Noviembre")\nelif ___2___:\n    print("Diciembre")\nelse:\n    print(___3___)',
        blanks: [
          { id: 1, solutions: ['"Marzo"', "'Marzo'"], hint: 'Mes 3 del año.', accept: 'any' },
          { id: 2, solutions: ['m == 12'], hint: 'Compara m con 12.' },
          { id: 3, solutions: ['"Mes inválido"', "'Mes inválido'", '"Mes invalido"', "'Mes invalido'"], hint: 'Mensaje de error.', accept: 'any' },
        ],
        tests: [
          { inputs: ['1'], expected: 'Enero' },
          { inputs: ['12'], expected: 'Diciembre' },
          { inputs: ['15'], expected: 'Mes inválido' },
        ],
        hints: ['Cada elif compara m con un número específico.', 'else captura todos los valores no contemplados.', 'elif m == 12: print("Diciembre")']
      },
      {
        kind: 'free',
        title: '¿Puede acceder a la beta?',
        statement: 'Una beta cerrada de un videojuego requiere edad mínima de 16 años Y nivel de cuenta de al menos 50. Pide ambos datos y muestra "Acceso a la beta" si cumple ambos; si no, "Acceso denegado".',
        starter: 'edad = int(input("Edad: "))\nnivel = int(input("Nivel: "))\n# Usa AND para combinar las dos condiciones\n___',
        tests: [
          { inputs: ['20', '75'], expected: 'Acceso a la beta' },
          { inputs: ['20', '30'], expected: 'Acceso denegado' },
          { inputs: ['14', '90'], expected: 'Acceso denegado' },
        ],
        hints: [
          'Combina dos condiciones con "and".',
          'if edad >= 16 and nivel >= 50:',
          'Recuerda incluir el else para mostrar "Acceso denegado".'
        ]
      },
      {
        kind: 'free',
        title: 'Tarifa de envío por peso',
        statement: 'Una empresa de envíos cobra según el peso del paquete: <1 kg → $2500; [1, 3) → $4500; [3, 10) → $7500; [10, 25) → $14000; ≥25 → $25000. Pide el peso (decimal) y muestra el costo.',
        starter: 'peso = float(input("Peso (kg): "))\n# Usa if/elif para cada tramo\n___',
        tests: [
          { inputs: ['0.5'], expected: '2500' },
          { inputs: ['2'], expected: '4500' },
          { inputs: ['5'], expected: '7500' },
          { inputs: ['15'], expected: '14000' },
          { inputs: ['30'], expected: '25000' },
        ],
        hints: [
          'Encadena con elif desde el tramo más bajo al más alto.',
          'Cada tramo tiene un costo fijo (no se multiplica).',
          'if peso < 1: print(2500) ; elif peso < 3: print(4500) ...'
        ]
      },
      {
        kind: 'free',
        title: 'Invernadero inteligente — autorización',
        statement: 'Un invernadero monitorea humedad (óptima entre 60% y 80% inclusive) y temperatura (óptima entre 18 y 26°C inclusive). Si ambas están en rango muestra "Condiciones óptimas". Si la humedad está mal muestra "Humedad fuera de rango". Si solo la temperatura falla muestra "Temperatura fuera de rango".',
        starter: 'h = float(input("Humedad: "))\nt = float(input("Temp: "))\n___',
        tests: [
          { inputs: ['70', '22'], expected: 'Condiciones óptimas' },
          { inputs: ['50', '22'], expected: 'Humedad fuera de rango' },
          { inputs: ['70', '30'], expected: 'Temperatura fuera de rango' },
        ],
        hints: [
          'Primero valida la humedad con un if/else externo.',
          'Adentro del if de humedad OK, valida la temperatura.',
          'if 60 <= h <= 80: if 18 <= t <= 26: ... else: ... else: ...'
        ]
      },
      {
        kind: 'free',
        title: 'Acuario marino — 3 condiciones',
        statement: 'Un acuario marino requiere: pH entre 7.8 y 8.4 (inclusive), temperatura entre 24 y 28°C (inclusive) y salinidad entre 32 y 35 ppt (inclusive). Si los tres están bien muestra "Acuario saludable"; en otro caso muestra "Acuario en riesgo".',
        starter: 'ph = float(input("pH: "))\ntemp = float(input("Temp: "))\nsal = float(input("Salinidad: "))\n___',
        tests: [
          { inputs: ['8.1', '26', '33'], expected: 'Acuario saludable' },
          { inputs: ['7.0', '26', '33'], expected: 'Acuario en riesgo' },
          { inputs: ['8.1', '30', '33'], expected: 'Acuario en riesgo' },
          { inputs: ['8.1', '26', '40'], expected: 'Acuario en riesgo' },
        ],
        hints: [
          'Combina las tres condiciones con AND.',
          'if 7.8 <= ph <= 8.4 and 24 <= temp <= 28 and 32 <= sal <= 35:',
          'else: print("Acuario en riesgo")'
        ]
      }
    ]
  },

  // ========================================================
  // M7 — WHILE (mientras)
  // ========================================================
  {
    id: 'while',
    name: 'Ciclo Mientras (while)',
    emoji: '🔁',
    tagline: 'Repetir mientras una condición sea verdadera',
    lessons: [
      {
        title: '¿Qué es un ciclo while?',
        body: [
          { type: 'p', text: 'Un **while** repite un bloque de código mientras una condición sea verdadera. Si nunca cambia, se repite **infinitamente**.' },
          { type: 'analogy', icon: '🥄', title: 'Como revolver la sopa',
            text: '"MIENTRAS la sopa no esté caliente, sigue revolviendo". Cuando alcanza la temperatura, dejas de revolver. Si la sopa nunca se calienta, sigues revolviendo para siempre 😅' },
          { type: 'code', text: 'n = 5\nwhile n > 0:\n    print("n =", n)\n    n = n - 1\nprint("Fin")' },
          { type: 'p', text: 'Salida:' },
          { type: 'code', text: 'n = 5\nn = 4\nn = 3\nn = 2\nn = 1\nFin' },
        ]
      },
      {
        title: 'Anatomía de un while',
        body: [
          { type: 'p', text: 'Todo while necesita 3 cosas:' },
          { type: 'whilesteps' },
          { type: 'note', text: '⚠️ Si olvidas modificar la variable de control, el ciclo NUNCA termina (bucle infinito).' },
        ]
      },
      {
        title: 'Validar entrada del usuario',
        body: [
          { type: 'p', text: 'Patrón muy común: usar una variable bandera (**flag**) para repetir hasta que el usuario ingrese un valor válido.' },
          { type: 'code', text: 'noValido = True\nwhile noValido:\n    try:\n        num = int(input("Número entre 1 y 9: "))\n        if num >= 1 and num <= 9:\n            noValido = False\n        else:\n            print("Error: fuera de rango")\n    except:\n        print("Error: no es un número")\nprint("OK:", num)' },
          { type: 'p', text: '**try/except** sirve para atrapar errores. Si int() falla porque el usuario escribió texto, se ejecuta el except en lugar de romper el programa.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: '¿Cuántas veces imprime?',
        statement: 'Dado:\n  n = 3\n  while n > 0:\n      print("hola")\n      n = n - 1\n¿Cuántas veces imprime "hola"?',
        choices: ['2 veces', '3 veces', '4 veces', 'Infinitas veces'],
        correctIndex: 1,
        explanation: 'n comienza en 3. Imprime y baja a 2 → imprime y baja a 1 → imprime y baja a 0 → la condición n > 0 ya es falsa. Total: 3 veces.',
        hints: ['Cuenta cuántas veces n sigue siendo > 0.', 'n vale 3, 2 y 1 mientras imprime.', 'Cuando n llega a 0 sale del ciclo. Total: 3 veces.']
      },
      {
        kind: 'predict',
        title: '¡Cuidado, ciclo infinito!',
        statement: 'Dado:\n  n = 5\n  while n > 0:\n      print(n)\n¿Qué sucede?',
        choices: ['Imprime 5 una vez', 'Imprime 5 cinco veces', 'Imprime infinitamente 5', 'Da error de sintaxis'],
        correctIndex: 2,
        explanation: 'La variable n nunca se modifica adentro del ciclo. La condición n > 0 siempre es verdadera. Bucle infinito.',
        hints: ['Revisa: ¿algo cambia el valor de n adentro?', 'Si n no se modifica, la condición nunca se vuelve falsa.', 'Bucle infinito: el programa nunca termina.']
      },
      {
        kind: 'fill',
        title: 'Contar de 1 a 5',
        statement: 'Imprime los números del 1 al 5 (cada uno en una línea) usando while.',
        template: 'i = ___1___\nwhile i <= ___2___:\n    print(i)\n    i = ___3___',
        blanks: [
          { id: 1, solutions: ['1'], hint: 'Valor inicial del contador.' },
          { id: 2, solutions: ['5'], hint: 'Valor máximo inclusivo.' },
          { id: 3, solutions: ['i + 1', 'i+1'], hint: 'Cómo se incrementa i.' },
        ],
        tests: [{ inputs: [], expected: '1\n2\n3\n4\n5' }],
        hints: [
          'Inicializa i en el primer número a mostrar.',
          'La condición debe permitir hasta 5 inclusive.',
          'Para subir de uno en uno: i = i + 1.'
        ]
      },
      {
        kind: 'free',
        title: 'Validar puntaje (50 a 100)',
        statement: 'Pide al usuario un puntaje entre 50 y 100. Si está fuera de rango, repite hasta que ingrese uno válido. Al final muestra "OK: <puntaje>".',
        starter: 'noValido = True\nwhile noValido:\n    p = int(input("Puntaje 50-100: "))\n    if ___:\n        noValido = False\n    else:\n        print("Error: fuera de rango")\nprint(___)',
        tests: [
          { inputs: ['30', '120', '75'], expected: 'Error: fuera de rango\nError: fuera de rango\nOK: 75' },
          { inputs: ['80'], expected: 'OK: 80' },
        ],
        hints: [
          'La condición de validez: p entre 50 y 100 inclusive.',
          'if p >= 50 and p <= 100: noValido = False',
          'print("OK:", p)'
        ]
      },
      {
        kind: 'free',
        title: 'Suma de 1 a N',
        statement: 'Pide un número N positivo y calcula la suma de 1 + 2 + 3 + ... + N. Muestra el resultado.',
        starter: 'n = int(input("N: "))\nsuma = 0\ni = 1\n# Usa while para sumar de 1 a n\n___\nprint(suma)',
        tests: [
          { inputs: ['5'], expected: '15' },
          { inputs: ['10'], expected: '55' },
          { inputs: ['1'], expected: '1' },
        ],
        hints: [
          'Mientras i <= n: suma += i, luego i += 1.',
          'while i <= n: suma = suma + i; i = i + 1',
          'No olvides incrementar i adentro del while.'
        ]
      }
    ]
  },

  // ========================================================
  // M8 — WHILE CON DÍGITOS
  // ========================================================
  {
    id: 'while-digits',
    name: 'Procesar Dígitos con while',
    emoji: '🔢',
    tagline: 'Extraer y procesar cada cifra de un número',
    lessons: [
      {
        title: 'La técnica clave: % 10 y // 10',
        body: [
          { type: 'p', text: 'Para procesar los dígitos de un número usamos dos operaciones:' },
          { type: 'digit-ops' },
          { type: 'code', text: 'numero = 3174\ndigito = numero % 10    # 4  (último dígito)\nnumero = numero // 10   # 317 (descarté el último)' },
          { type: 'analogy', icon: '🍞', title: 'Como cortar una baguette',
            text: 'Cada vuelta del while sacas la rebanada de la derecha (% 10) y guardas el pan restante (// 10). Sigues hasta que no quede pan.' },
        ]
      },
      {
        title: 'Plantilla típica',
        body: [
          { type: 'p', text: 'Casi todos los ejercicios con dígitos siguen este patrón:' },
          { type: 'code', text: 'numero = int(input())\nwhile numero > 0:\n    digito = numero % 10\n    # ...hacer algo con digito (sumarlo, contarlo, comparar...)\n    numero = numero // 10' },
          { type: 'note', text: 'Cuando numero llega a 0, el while termina. Recorrió TODOS los dígitos de derecha a izquierda.' },
        ]
      },
      {
        title: 'Traza paso a paso',
        body: [
          { type: 'p', text: 'Veamos cómo se procesa el número **3174** en cada iteración:' },
          { type: 'tracetable',
            cols: ['Iter', 'numero antes', 'digito = numero % 10', 'numero // 10 (después)'],
            rows: [
              ['1', '3174', '4', '317'],
              ['2', '317', '7', '31'],
              ['3', '31', '1', '3'],
              ['4', '3', '3', '0 → termina'],
            ] },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Predice la salida',
        statement: '¿Qué imprime?\n  numero = 5318\n  suma = 0\n  while numero > 0:\n      digito = numero % 10\n      suma = suma + digito\n      numero = numero // 10\n  print(suma)',
        choices: ['8', '17', '13', '21'],
        correctIndex: 1,
        explanation: '5 + 3 + 1 + 8 = 17. Suma todos los dígitos.',
        hints: ['Suma los dígitos uno por uno.', '5 + 3 + 1 + 8.', 'Total: 17']
      },
      {
        kind: 'predict',
        title: 'Contar dígitos pares',
        statement: '¿Qué imprime?\n  numero = 53806\n  x = 0\n  while numero > 0:\n      r = numero % 10\n      r = r % 2\n      if r == 0:\n          x = x + 1\n      numero = numero // 10\n  print(x)',
        choices: ['2', '3', '4', '5'],
        correctIndex: 1,
        explanation: 'Dígitos del número: 5, 3, 8, 0, 6. Los pares son 8, 0, 6 → 3 pares en total.',
        hints: [
          'Encuentra los dígitos: 5, 3, 8, 0, 6.',
          'Cuenta cuántos son pares (resto 0 al dividir por 2). Recuerda que 0 es par.',
          '8, 0, 6 son pares. El 5 y el 3 no. Total: 3.'
        ]
      },
      {
        kind: 'fill',
        title: 'Sumar todos los dígitos',
        statement: 'Lee un entero positivo y muestra la suma de todos sus dígitos.',
        template: 'numero = int(input())\nsuma = 0\nwhile numero > 0:\n    digito = ___1___\n    suma = suma + digito\n    numero = ___2___\nprint(suma)',
        blanks: [
          { id: 1, solutions: ['numero % 10', 'numero%10'], hint: 'Para extraer el último dígito.' },
          { id: 2, solutions: ['numero // 10', 'numero//10'], hint: 'Para descartar el último dígito.' },
        ],
        tests: [
          { inputs: ['12345'], expected: '15' },
          { inputs: ['9999'], expected: '36' },
          { inputs: ['7'], expected: '7' },
        ],
        hints: ['% 10 obtiene el último dígito.', '// 10 elimina el último dígito.', 'numero % 10 y numero // 10.']
      },
      {
        kind: 'fill',
        title: 'Contar cuántos 5 hay en un código',
        statement: 'Cuenta cuántas veces aparece el dígito **5** en un número entero positivo.',
        template: 'numero = int(input())\ncont = 0\nwhile numero > 0:\n    r = numero % 10\n    if ___1___:\n        cont = cont + 1\n    numero = numero // 10\nprint(cont)',
        blanks: [{ id: 1, solutions: ['r == 5'], hint: 'Compara r con 5.' }],
        tests: [
          { inputs: ['52515'], expected: '3' },
          { inputs: ['5555'], expected: '4' },
          { inputs: ['1234'], expected: '0' },
        ],
        hints: ['Cada vuelta, revisa si el dígito r es 5.', 'Si lo es, incrementa cont.', 'if r == 5:']
      },
      {
        kind: 'free',
        title: 'Invertir un número',
        statement: 'Pide un entero positivo y muestra su versión invertida. Ej: 2023 → 3202.',
        starter: 'numero = int(input())\ninvertido = 0\nwhile numero > 0:\n    digito = ___\n    invertido = ___\n    numero = ___\nprint(invertido)',
        tests: [
          { inputs: ['2023'], expected: '3202' },
          { inputs: ['12345'], expected: '54321' },
          { inputs: ['7'], expected: '7' },
        ],
        hints: [
          'Cada vuelta saca el último dígito con %10.',
          'Construye el invertido multiplicando por 10 y sumando el dígito.',
          'invertido = invertido * 10 + digito ; numero = numero // 10'
        ]
      },
      {
        kind: 'free',
        title: 'Total de likes en una racha',
        statement: 'Un creador de contenido registra cada hora la cantidad de likes recibidos (entre 0 y 9) y los concatena en un único número. Pide el número y muestra el total acumulado del día con el formato "Likes del día: X".',
        starter: 'numero = int(input())\nsuma = 0\nwhile numero > 0:\n    ___\nprint("Likes del día:", suma)',
        tests: [
          { inputs: ['41238'], expected: 'Likes del día: 18' },
          { inputs: ['70407'], expected: 'Likes del día: 18' },
          { inputs: ['22222'], expected: 'Likes del día: 10' },
        ],
        hints: [
          'Es la suma de los dígitos.',
          'Adentro: digito = numero % 10; suma += digito; numero //= 10.',
          'Asegúrate que el print final use el formato exacto del enunciado.'
        ]
      },
      {
        kind: 'free',
        title: 'Productos premium (cuenta cuántos 7)',
        statement: 'En el inventario de una tienda, cada dígito del código de un lote indica el nivel de un producto. Los productos premium tienen nivel **7**. Cuenta cuántos productos premium hay y muestra "Productos premium: X".',
        starter: 'numero = int(input())\ncont = 0\nwhile numero > 0:\n    ___\nprint("Productos premium:", cont)',
        tests: [
          { inputs: ['72173707'], expected: 'Productos premium: 4' },
          { inputs: ['12345'], expected: 'Productos premium: 0' },
          { inputs: ['7777'], expected: 'Productos premium: 4' },
        ],
        hints: [
          'Extrae cada dígito y compara con 7.',
          'if digito == 7: cont = cont + 1.',
          'No olvides hacer numero //= 10 al final del while.'
        ]
      },
      {
        kind: 'free',
        title: 'Mejor puntaje del torneo',
        statement: 'Un equipo registra los puntajes obtenidos en cada partida concatenados como dígitos (0 a 9) de un número. Encuentra el mejor puntaje (dígito mayor) y muestra "Mejor puntaje: X".',
        starter: 'numero = int(input())\nmaximo = 0\nwhile numero > 0:\n    digito = numero % 10\n    if ___:\n        maximo = digito\n    numero = numero // 10\nprint("Mejor puntaje:", maximo)',
        tests: [
          { inputs: ['41385'], expected: 'Mejor puntaje: 8' },
          { inputs: ['22222'], expected: 'Mejor puntaje: 2' },
          { inputs: ['604'], expected: 'Mejor puntaje: 6' },
        ],
        hints: [
          'Compara cada dígito con el máximo actual.',
          'if digito > maximo: maximo = digito.',
          'Iniciar maximo en 0 está bien porque los dígitos van de 0 a 9.'
        ]
      },
      {
        kind: 'free',
        title: 'Promedio de goles por partido',
        statement: 'Un equipo concatena en un único número los goles marcados en cada partido (un dígito por partido). Calcula el promedio (división entera) de goles y muestra "Promedio de goles: X".',
        starter: 'numero = int(input())\nsuma = 0\ncont = 0\nwhile numero > 0:\n    ___\npromedio = suma // cont\nprint("Promedio de goles:", promedio)',
        tests: [
          { inputs: ['13572'], expected: 'Promedio de goles: 3' },
          { inputs: ['4444'], expected: 'Promedio de goles: 4' },
          { inputs: ['285'], expected: 'Promedio de goles: 5' },
        ],
        hints: [
          'Necesitas la suma de los dígitos y la cantidad de dígitos.',
          'En cada vuelta: suma += digito; cont += 1; numero //= 10.',
          'Divide al final con // para obtener un entero.'
        ]
      }
    ]
  },

  // ========================================================
  // M9 — FUNCIONES
  // ========================================================
  {
    id: 'functions',
    name: 'Funciones',
    emoji: '🧩',
    tagline: 'Código reutilizable: empaquetar lógica con un nombre',
    lessons: [
      {
        title: '¿Qué es una función?',
        body: [
          { type: 'p', text: 'Una **función** es un fragmento de código reutilizable que tiene un **nombre**, recibe **datos de entrada** (argumentos) y puede **devolver un resultado**.' },
          { type: 'analogy', icon: '☕', title: 'Como una máquina de café',
            text: 'Pones agua y café (entradas), presionas el botón (llamada), y obtienes una taza de café (salida). No te interesa cómo funciona por dentro: solo cómo usarla.' },
          { type: 'code', text: '# Funciones que ya conoces:\nprint("Hola")          # nombre: print | argumento: "Hola"\nresultado = int("42")  # nombre: int   | argumento: "42" | retorno: 42\nmax_valor = max(3, 7)  # 2 argumentos | retorno: 7' },
        ]
      },
      {
        title: 'Crear tu propia función',
        body: [
          { type: 'p', text: 'Usamos la palabra **def** seguida del nombre, los parámetros entre paréntesis y dos puntos. El bloque interior va indentado.' },
          { type: 'code', text: 'def saludar(nombre):\n    print("Hola,", nombre)\n\n# Para usarla, la "llamamos":\nsaludar("Ana")    # Hola, Ana\nsaludar("Luis")   # Hola, Luis' },
          { type: 'p', text: 'Para que la función **devuelva un valor**, usamos `return`:' },
          { type: 'code', text: 'def doble(x):\n    return x * 2\n\nresultado = doble(5)   # 10\nprint(doble(7))         # 14' },
        ]
      },
      {
        title: 'Anotaciones de tipo',
        body: [
          { type: 'p', text: 'Podemos indicar el tipo de cada parámetro y del valor de retorno (es opcional pero ayuda a leer el código):' },
          { type: 'code', text: 'def calcular_velocidad(distancia: float, tiempo: float) -> float:\n    return distancia / tiempo\n\nv = calcular_velocidad(120, 2)\nprint(v)   # 60.0  (km/h)' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Función que duplica',
        statement: 'Completa la función doble que recibe un número y devuelve su doble.',
        template: 'def doble(x):\n    ___1___\n\nprint(doble(5))\nprint(doble(8))',
        blanks: [{ id: 1, solutions: ['return x * 2', 'return x*2', 'return 2 * x', 'return 2*x'], hint: 'Usa return para devolver el doble.' }],
        tests: [{ inputs: [], expected: '10\n16' }],
        hints: ['Para devolver un valor desde una función usa return.', 'Multiplica x por 2.', 'return x * 2']
      },
      {
        kind: 'fill',
        title: 'Calcular velocidad media',
        statement: 'Completa la función que calcula la velocidad media: v = distancia / tiempo.',
        template: 'def calcular_velocidad(distancia, tiempo):\n    return ___1___\n\nprint(calcular_velocidad(120, 2))',
        blanks: [{ id: 1, solutions: ['distancia / tiempo', 'distancia/tiempo'], hint: 'Dividir distancia entre tiempo.' }],
        tests: [{ inputs: [], expected: '60.0' }],
        hints: ['Velocidad = distancia ÷ tiempo.', 'En Python: distancia / tiempo.', 'return distancia / tiempo']
      },
      {
        kind: 'free',
        title: 'Costo total de plan anual',
        statement: 'Crea la función costo_plan(precio_mensual, dispositivos, meses) que devuelva el costo total de una suscripción: precio_mensual × dispositivos × meses. Prueba con costo_plan(1500, 2, 12) — debe dar 36000.',
        starter: 'def costo_plan(precio_mensual, dispositivos, meses):\n    ___\n\nprint(costo_plan(1500, 2, 12))',
        tests: [{ inputs: [], expected: '36000' }],
        hints: [
          'Multiplica los tres parámetros.',
          'return precio_mensual * dispositivos * meses.',
          'No olvides el return.'
        ]
      },
      {
        kind: 'free',
        title: 'Clasificar rango en eSports',
        statement: 'Crea clasificar_rango(puntos) que devuelva: "Bronce" si puntos < 500, "Plata" si 500-1499, "Oro" si 1500-2999, "Diamante" si >= 3000. Si puntos < 0 devuelve "Puntaje inválido".',
        starter: 'def clasificar_rango(puntos):\n    ___\n\nprint(clasificar_rango(300))\nprint(clasificar_rango(1000))\nprint(clasificar_rango(2500))\nprint(clasificar_rango(4000))\nprint(clasificar_rango(-10))',
        tests: [{ inputs: [], expected: 'Bronce\nPlata\nOro\nDiamante\nPuntaje inválido' }],
        hints: [
          'Primero valida puntos < 0 y devuelve "Puntaje inválido".',
          'Encadena if/elif para cada rango.',
          'if puntos < 0: return "Puntaje inválido" ; if puntos < 500: return "Bronce" ; elif puntos < 1500: return "Plata" ; ...'
        ]
      },
      {
        kind: 'free',
        title: 'Tarifa de car-sharing',
        statement: 'Crea calcular_tarifa(horas) para un servicio de auto compartido: hasta 1h → 500; entre 1 y 3h → 500 + 300×(horas-1); entre 3 y 8h → 1100 + 200×(horas-3); más de 8h → plan día completo $3000. Si horas ≤ 0 devuelve "Valor inválido".',
        starter: 'def calcular_tarifa(horas):\n    ___\n\nprint(calcular_tarifa(0.5))\nprint(calcular_tarifa(2))\nprint(calcular_tarifa(5))\nprint(calcular_tarifa(10))',
        tests: [{ inputs: [], expected: '500\n800\n1500\n3000' }],
        hints: [
          'Encadena if/elif por tramo.',
          'Recuerda devolver int (puedes usar int(...)).',
          'if horas <= 0: return "Valor inválido" ; elif horas <= 1: return 500 ; elif horas <= 3: return int(500 + 300*(horas-1)) ...'
        ]
      },
      {
        kind: 'free',
        title: 'Combinar funciones: leer + procesar',
        statement: 'Crea dos funciones. leer_numero() pide un entero positivo (vuelve a pedir si es <= 0) y lo devuelve. sumar_digitos(n) devuelve la suma de sus dígitos. Imprime sumar_digitos(leer_numero()).',
        starter: 'def leer_numero():\n    noValido = True\n    while noValido:\n        n = int(input("Número: "))\n        ___\n    return n\n\ndef sumar_digitos(n):\n    suma = 0\n    ___\n    return suma\n\nprint(sumar_digitos(leer_numero()))',
        tests: [
          { inputs: ['-5', '0', '12345'], expected: '15' },
          { inputs: ['9999'], expected: '36' },
        ],
        hints: [
          'En leer_numero: if n > 0: noValido = False (else: imprime error).',
          'En sumar_digitos: while n > 0: digito = n % 10; suma += digito; n //= 10.',
          'Las dos funciones se combinan en el print final.'
        ]
      }
    ]
  },

  // ========================================================
  // M10 — PROYECTO FINAL INTEGRADOR
  // ========================================================
  {
    id: 'capstone',
    name: 'Proyecto Final: Chasqui Express',
    emoji: '📦',
    tagline: 'Construye un sistema completo paso a paso usando TODO lo aprendido',
    lessons: [
      {
        title: '🎯 El proyecto que vamos a construir',
        body: [
          { type: 'p', text: 'Vas a desarrollar el **sistema de envíos** de Chasqui Express, una empresa de delivery. El sistema permite procesar varios envíos en una jornada, calcular su tarifa según distancia y peso, clasificarlos y llevar registro.' },
          { type: 'analogy', icon: '🧩', title: 'Un programa = muchas piezas pequeñas',
            text: 'Igual que un auto se construye de motor + ruedas + asientos, un programa grande se construye con funciones pequeñas. Vamos a fabricar cada pieza por separado y al final ensamblarlas en el sistema completo.' },
          { type: 'p', text: '**El plan de construcción** (cada ejercicio fabrica una pieza):' },
        ]
      },
      {
        title: '🗺️ Hoja de ruta',
        body: [
          { type: 'p', text: 'Estos son los pasos. Cada ejercicio aprovecha lo que construiste antes:' },
          { type: 'code', text: '🔨 Paso 1 — Función calcular_tarifa(km, peso)\n         (Variables · Operadores · Funciones)\n\n🔨 Paso 2 — Función clasificar_envio(tarifa)\n         (if/elif/else dentro de una función)\n\n🔨 Paso 3 — Función pedir_numero_positivo(mensaje)\n         (while · try/except · validación de entrada)\n\n🔨 Paso 4 — Función contar_envios(codigo)\n         (while · operaciones con dígitos: % 10 y // 10)\n\n🔨 Paso 5 — Función procesar_envio()\n         (Integra TODAS las anteriores)\n\n🚀 Paso 6 — Programa principal con bucle\n         (while con bandera · combina TODO el sistema)' },
          { type: 'note', text: '📦 En cada ejercicio, las funciones que ya creaste vienen incluidas en el código inicial — solo agregas la nueva pieza. ¡Tu sistema va creciendo paso a paso!' },
          { type: 'analogy', icon: '🏗️', title: 'Construcción modular',
            text: 'Así trabajan los programadores en la vida real: dividen un problema grande en piezas pequeñas, las prueban una por una, y al final las conectan.' },
        ]
      }
    ],
    exercises: [
      // ----- Paso 1: calcular_tarifa -----
      {
        kind: 'free',
        title: '🔨 Paso 1 — Función calcular_tarifa(km, peso)',
        statement: 'Crea la función calcular_tarifa(km, peso) que reciba los kilómetros del recorrido y el peso del paquete (kg), y devuelva la tarifa con la fórmula:\n\n    tarifa = 1500 + km × 250 + peso × 100\n\nLa función NO debe imprimir nada — solo devolver el valor con return.',
        starter: '# Paso 1 del proyecto: calcular la tarifa del envío\n\ndef calcular_tarifa(km, peso):\n    # TODO: aplica la fórmula y devuelve el resultado\n    ___\n\n# Pruebas\nprint(calcular_tarifa(5, 2))     # 2950\nprint(calcular_tarifa(10, 4))    # 4400\nprint(calcular_tarifa(3, 1))     # 2350',
        tests: [
          { inputs: [], expected: '2950\n4400\n2350' }
        ],
        hints: [
          'Aplica la fórmula tal cual: 1500 + km * 250 + peso * 100.',
          'La función debe usar return, no print.',
          'return 1500 + km * 250 + peso * 100'
        ]
      },

      // ----- Paso 2: clasificar_envio -----
      {
        kind: 'free',
        title: '🔨 Paso 2 — Función clasificar_envio(tarifa)',
        statement: 'Ahora crea clasificar_envio(tarifa) que reciba el valor de la tarifa y devuelva una categoría según esta tabla:\n\n  • tarifa < 2500          → "Estándar"\n  • 2500 ≤ tarifa < 4000   → "Premium"\n  • 4000 ≤ tarifa < 6000   → "Express"\n  • tarifa ≥ 6000          → "Urgente"\n\nUsa if/elif/else. Tu función calcular_tarifa anterior ya viene incluida.',
        starter: '# Paso 1 (ya hecho) — viene incluida\ndef calcular_tarifa(km, peso):\n    return 1500 + km * 250 + peso * 100\n\n# Paso 2 — Nueva función a completar:\ndef clasificar_envio(tarifa):\n    # TODO: usa if/elif/else para devolver la categoría\n    ___\n\n# Pruebas combinando las dos funciones:\nprint(clasificar_envio(calcular_tarifa(2, 1)))    # Estándar (2100)\nprint(clasificar_envio(calcular_tarifa(5, 2)))    # Premium  (2950)\nprint(clasificar_envio(calcular_tarifa(10, 4)))   # Express  (4400)\nprint(clasificar_envio(calcular_tarifa(20, 10)))  # Urgente  (7500)',
        tests: [
          { inputs: [], expected: 'Estándar\nPremium\nExpress\nUrgente' }
        ],
        hints: [
          'Empieza con el caso más bajo: if tarifa < 2500: return "Estándar".',
          'Encadena con elif para los rangos intermedios. Cada return termina la función.',
          'if tarifa < 2500: return "Estándar"\nelif tarifa < 4000: return "Premium"\nelif tarifa < 6000: return "Express"\nelse: return "Urgente"'
        ]
      },

      // ----- Paso 3: pedir_numero_positivo -----
      {
        kind: 'free',
        title: '🔨 Paso 3 — Función pedir_numero_positivo(mensaje)',
        statement: 'Crea pedir_numero_positivo(mensaje) que muestre el mensaje, lea un número decimal del usuario y lo devuelva. Pero ojo:\n\n  • Si el usuario escribe algo que NO es número → muestra "Error: no es un número" y vuelve a pedir.\n  • Si ingresa un número ≤ 0 → muestra "Error: debe ser positivo" y vuelve a pedir.\n  • Solo termina cuando obtiene un número positivo válido.\n\nUsa while + try/except.',
        starter: '# Funciones anteriores (ya hechas)\ndef calcular_tarifa(km, peso):\n    return 1500 + km * 250 + peso * 100\n\ndef clasificar_envio(tarifa):\n    if tarifa < 2500: return "Estándar"\n    elif tarifa < 4000: return "Premium"\n    elif tarifa < 6000: return "Express"\n    else: return "Urgente"\n\n# Paso 3 — Nueva función a completar:\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if ___:\n                noValido = False\n            else:\n                print("Error: debe ser positivo")\n        except:\n            print("Error: no es un número")\n    return n\n\n# Prueba:\nkm = pedir_numero_positivo("Km del recorrido: ")\nprint("Km registrados:", km)',
        tests: [
          { inputs: ['abc', '-5', '0', '8'], expected: 'Error: no es un número\nError: debe ser positivo\nError: debe ser positivo\nKm registrados: 8.0' },
          { inputs: ['5.5'], expected: 'Km registrados: 5.5' }
        ],
        hints: [
          'La condición para que sea válido: n > 0.',
          'Cuando es válido, asigna noValido = False para salir del while.',
          'if n > 0: noValido = False'
        ]
      },

      // ----- Paso 4: contar_envios -----
      {
        kind: 'free',
        title: '🔨 Paso 4 — Función contar_envios(codigo)',
        statement: 'En Chasqui Express, cada repartidor lleva un código numérico donde cada dígito representa un envío realizado en la jornada. Crea contar_envios(codigo) que reciba ese entero positivo y devuelva cuántos dígitos tiene (= cuántos envíos hizo).\n\nEjemplo: 12345 → 5 envíos; 8 → 1 envío; 12345678 → 8 envíos.\n\nUsa el patrón del while con dígitos: en cada vuelta descartas el último dígito con // 10 y cuentas una vuelta más.',
        starter: '# Funciones anteriores (ya hechas) — no las edites\ndef calcular_tarifa(km, peso):\n    return 1500 + km * 250 + peso * 100\n\ndef clasificar_envio(tarifa):\n    if tarifa < 2500: return "Estándar"\n    elif tarifa < 4000: return "Premium"\n    elif tarifa < 6000: return "Express"\n    else: return "Urgente"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\n# Paso 4 — Nueva función:\ndef contar_envios(codigo):\n    cont = 0\n    while ___:\n        cont = cont + 1\n        codigo = ___\n    return cont\n\n# Pruebas:\nprint(contar_envios(12345))      # 5\nprint(contar_envios(8))          # 1\nprint(contar_envios(12345678))   # 8',
        tests: [
          { inputs: [], expected: '5\n1\n8' }
        ],
        hints: [
          'El while sigue mientras codigo > 0.',
          'Para "borrar" el último dígito: codigo = codigo // 10.',
          'while codigo > 0: cont = cont + 1; codigo = codigo // 10'
        ]
      },

      // ----- Paso 5: procesar_envio -----
      {
        kind: 'free',
        title: '🔨 Paso 5 — Función procesar_envio()',
        statement: 'Esta función NO recibe parámetros y NO devuelve nada (solo muestra cosas). Debe:\n\n  1. Pedir los km usando pedir_numero_positivo("Km del recorrido: ")\n  2. Pedir el peso usando pedir_numero_positivo("Peso del paquete (kg): ")\n  3. Calcular la tarifa con calcular_tarifa\n  4. Clasificarla con clasificar_envio\n  5. Mostrar exactamente:\n     "Tarifa: <valor>"\n     "Categoría: <texto>"\n\nPara el valor numérico de la tarifa, usa round(tarifa, 2).',
        starter: '# Funciones de los pasos anteriores (NO editar)\ndef calcular_tarifa(km, peso):\n    return 1500 + km * 250 + peso * 100\n\ndef clasificar_envio(tarifa):\n    if tarifa < 2500: return "Estándar"\n    elif tarifa < 4000: return "Premium"\n    elif tarifa < 6000: return "Express"\n    else: return "Urgente"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\ndef contar_envios(codigo):\n    cont = 0\n    while codigo > 0:\n        cont = cont + 1\n        codigo = codigo // 10\n    return cont\n\n# Paso 5 — Nueva función:\ndef procesar_envio():\n    km = ___\n    peso = ___\n    tarifa = ___\n    categoria = ___\n    print("Tarifa:", round(tarifa, 2))\n    print("Categoría:", categoria)\n\n# Prueba:\nprocesar_envio()',
        tests: [
          { inputs: ['5', '2'], expected: 'Tarifa: 2950.0\nCategoría: Premium' },
          { inputs: ['20', '10'], expected: 'Tarifa: 7500.0\nCategoría: Urgente' },
          { inputs: ['abc', '3', '1'], expected: 'Error: no es un número\nTarifa: 2350.0\nCategoría: Estándar' }
        ],
        hints: [
          'No reescribas las funciones — solo úsalas. km = pedir_numero_positivo("Km del recorrido: ").',
          'Para la tarifa: tarifa = calcular_tarifa(km, peso). Para la categoría: categoria = clasificar_envio(tarifa).',
          'Ya está casi todo escrito; solo conecta las funciones que tú mismo construiste.'
        ]
      },

      // ----- Paso 6: programa principal -----
      {
        kind: 'free',
        title: '🚀 Paso 6 — Programa Principal (¡el sistema completo!)',
        statement: 'Construye el bucle principal del sistema. Debe:\n\n  1. Mostrar "=== Chasqui Express ===" al inicio (una sola vez)\n  2. Repetir mientras el operador quiera procesar más envíos:\n     • Mostrar "--- Nuevo envío ---"\n     • Llamar a procesar_envio()\n     • Preguntar "¿Procesar otro envío? (s/n): "\n     • Si responde "s" o "S" → seguir. Cualquier otra cosa → terminar.\n  3. Al final, mostrar "Sesión finalizada".\n\nEste es un while con bandera (flag). Mismo patrón que la validación de números, pero ahora la bandera depende de la respuesta del usuario.',
        starter: '# Sistema completo — Chasqui Express\n# Todas las funciones anteriores YA están definidas\n\ndef calcular_tarifa(km, peso):\n    return 1500 + km * 250 + peso * 100\n\ndef clasificar_envio(tarifa):\n    if tarifa < 2500: return "Estándar"\n    elif tarifa < 4000: return "Premium"\n    elif tarifa < 6000: return "Express"\n    else: return "Urgente"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\ndef procesar_envio():\n    km = pedir_numero_positivo("Km del recorrido: ")\n    peso = pedir_numero_positivo("Peso del paquete (kg): ")\n    tarifa = calcular_tarifa(km, peso)\n    print("Tarifa:", round(tarifa, 2))\n    print("Categoría:", clasificar_envio(tarifa))\n\n# === Paso 6: TU CÓDIGO va aquí ===\nprint("=== Chasqui Express ===")\n\ncontinuar = True\nwhile continuar:\n    print("--- Nuevo envío ---")\n    # 1) Procesar un envío\n    ___\n    # 2) Preguntar si seguimos\n    respuesta = input("¿Procesar otro envío? (s/n): ")\n    if ___:\n        continuar = False\n\nprint("Sesión finalizada")\n',
        tests: [
          {
            inputs: ['5', '2', 'n'],
            expected: '=== Chasqui Express ===\n--- Nuevo envío ---\nTarifa: 2950.0\nCategoría: Premium\nSesión finalizada'
          },
          {
            inputs: ['5', '2', 's', '20', '10', 'n'],
            expected: '=== Chasqui Express ===\n--- Nuevo envío ---\nTarifa: 2950.0\nCategoría: Premium\n--- Nuevo envío ---\nTarifa: 7500.0\nCategoría: Urgente\nSesión finalizada'
          },
          {
            inputs: ['3', '1', 's', '10', '4', 's', '5', '2', 'x'],
            expected: '=== Chasqui Express ===\n--- Nuevo envío ---\nTarifa: 2350.0\nCategoría: Estándar\n--- Nuevo envío ---\nTarifa: 4400.0\nCategoría: Express\n--- Nuevo envío ---\nTarifa: 2950.0\nCategoría: Premium\nSesión finalizada'
          }
        ],
        hints: [
          'Adentro del while, llama a procesar_envio().',
          'Para terminar el bucle: si la respuesta NO es "s" ni "S", pon continuar = False. Es decir: if respuesta != "s" and respuesta != "S": continuar = False.',
          'Solución resumida:\n  procesar_envio()\n  respuesta = input(...)\n  if respuesta != "s" and respuesta != "S":\n      continuar = False'
        ]
      },

      // ----- Bonus: extender el sistema -----
      {
        kind: 'predict',
        title: '🎓 ¡Felicitaciones! Pregunta de reflexión',
        statement: 'Acabas de construir un sistema real usando TODOS los conceptos del curso. Si quisieras agregar la validación del código postal del destinatario al sistema, ¿qué módulos necesitarías combinar?',
        choices: [
          'Solo variables y print',
          'Solo if/else',
          'Solo while',
          'Funciones + while + manejo de dígitos + condicionales (todo combinado)'
        ],
        correctIndex: 3,
        explanation: '¡Exacto! Validar un código postal requiere recorrer sus dígitos (while + %10 + //10), aplicar operaciones aritméticas, comparar con condicionales, y empaquetar todo en una función. Eso es precisamente lo que has aprendido: a combinar piezas pequeñas para resolver problemas grandes. 🎉',
        hints: [
          'Piensa: para extraer cada dígito del código postal necesitas...',
          'Y para validar si está dentro de un rango necesitas...',
          'Y para empaquetar todo eso de forma reutilizable necesitas...'
        ]
      }
    ]
  }
];
