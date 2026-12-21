# Biosfera · Alpha 0.13.2

Laboratorio astronómico 3D para navegador en español. Three.js + Vite; sin cuentas, pagos ni recursos gráficos remotos.

## Jugar online y publicar

Web: **https://davidguv.github.io/biosfera/**

Cada push a `main` ejecuta `.github/workflows/pages.yml`: instala dependencias con `npm ci`, ejecuta las pruebas, compila para `/biosfera/` y despliega `dist/` en GitHub Pages.

- GitHub Pages está configurado con **GitHub Actions** como fuente (Settings → Pages → Build and deployment). Cada publicación usa HTTPS en la URL indicada arriba.
- Después del despliegue, el workflow comprueba por HTTP el commit publicado (`build.json`), el backend WASM y los recursos JS/CSS. No sustituye una prueba de renderizado WebGL.
- También se puede lanzar desde Actions → Deploy GitHub Pages → Run workflow.
- Comprobación local: `npm ci && npm test && npm run build:pages`.
- Ya no es necesario regenerar ni actualizar `docs/`: esa carpeta conserva el primer despliegue preparado, pero el workflow publica directamente `dist/`.
- `npm run publish:pages` se conserva como alternativa para preparar `docs/` manualmente; no es necesario en el flujo automático.
- `npm run build` y `npm run standalone` conservan su comportamiento.
- `planet-kernel.wasm` está versionado; no hace falta instalar el compilador nativo para publicar.
- Los originales descargados no se versionan; `assets/planet-library/` contiene los mapas preparados necesarios para jugar y probar.
- Las partidas se guardan en este navegador y este origen; no se transfieren automáticamente desde el archivo local u otra URL.

## Abrir y jugar

Descomprime el ZIP y abre **JUGAR.html** con un navegador moderno y WebGL. Es autocontenido: no hace falta Node ni conexión a un CDN. El guardado local puede variar según la política del navegador con archivos locales.

## Corrección de texturas y visibilidad · 0.13.2

- El normal map provisional del generador era RGB (3 bytes) pero se subía como RGBA (4 bytes). Corregido a `[128,128,255,255]`, con validación de tipo, dimensiones y longitud de todos los buffers antes de crear/actualizar DataTexture; evita `texSubImage2D: ArrayBufferView not big enough`.
- Las partículas conservan profundidad, pero su tamaño en pantalla se limita a 2,5–7 px (polvo 3–12 px). El radio cosmético del estallido tiene un mínimo dependiente de distancia/campo visual: visible también en panorámica, sin recrear grandes discos al acercarse. No modifica colisiones, masas ni física.
- La prueba de navegador registra también errores de consola/WebGL y comprueba `getError()` después de las subidas reales de texturas; prueba colisión cercana y Vivero de mundos en vista general. Se espera a un efecto realmente visible (`hit` y edad >0,3 s), no solo al contador: los eventos estadísticos tienen una fase de aproximación invisible.

## Impactos con partículas · 0.13.1

- El juego arranca con **Impactos ampliados: sí**. El botón permite volver a contactos físicos. Los contactos ampliados usan radios visuales exagerados: son una demostración, no mayor precisión física, y no cambian la gravedad.
- Three.js Points sustituye los anillos por 240–480 partículas incandescentes y 80 motas de polvo por impacto: eyección tridimensional direccional, velocidades variadas en el marco del remanente, tamaños proporcionales al cuerpo (también en vistas locales), enfriamiento, destello breve y disipación en 2,8 s.
- Máximo 12 efectos simultáneos (6.720 partículas), sin texturas ni dependencias nuevas. Son efectos cosméticos, no cuerpos ni masa añadida al integrador WASM. El polvo se expande de forma artística: no se calcula hidrodinámica.
- Pruebas: `tests/impact-effects.test.js` y `tests/browser-impacts.mjs`.

## Espacio profundo, proporciones solares y Auto variado · 0.13

### Fondo espacial

Un fondo artístico de nebulosas tenues y cinco galaxias lejanas, acompañado por 3.944 estrellas y pequeños grupos. Colores y contraste bajos: la estrella central, los planetas y la interfaz siguen siendo protagonistas. No pretende ser un catálogo ni representar sistemas planetarios resueltos a simple vista.

La imagen esférica sin costuras se genera **fuera del navegador con WASM**, desde `native/space-kernel.c`, y se distribuye como WebP local de ~11 KiB. `npm run build:space` permite regenerarla con el compilador opcional existente y Pillow. El navegador solo carga la textura 2048×1024 (8 MiB RGBA base, más mipmaps); no genera ruido por fotograma. El fondo no usa niebla ni animación, centelleo o deriva propios; acompaña solo la rotación de mirada y se centra en la cámara para evitar paralaje de traslación. No añade cuerpos a la física. Diagnóstico en `window.biosfera.performance().background`.

### Tamaños del Sistema Solar

El error anterior era **visual**: cada planeta recibía una escala distinta y un recorte independiente según el espacio orbital y sus lunas. Eso podía hacer Mercurio/Marte mayores que Tierra y casi igualar los cuatro gigantes.

Ahora los ocho planetas comparten **un único factor de radio visual**. Respecto a Tierra: Mercurio 0,383; Venus 0,949; Marte 0,532; Júpiter 11,21; Saturno 9,45; Urano 4,01; Neptuno 3,88. Son los radios nominales redondeados del modelo, coherentes con las [fichas planetarias NASA](https://nssdc.gsfc.nasa.gov/planetary/factsheet/). Los anillos de Saturno no son su radio planetario.

Las **distancias siguen comprimidas**, las separaciones lunares se amplían para legibilidad y el **Sol sigue a escala ilustrativa**: no se afirma una única escala física global. La perspectiva y el zoom cambian el tamaño aparente. Las pruebas comparan también las escalas reales de las mallas, no solo los datos de las fichas. Ninguna masa, fuerza o período orbital cambia.

### Auto con más ritmo y variedad

**Cinemático · ágil** es el valor inicial cuando no hay una preferencia guardada. Acelera la traslación y la variación de altura, con giro de mirada limitado a 2,8°/s, aceleración acotada y cambios de plano cada ~18–32 s sin acelerar para cumplir un plazo. No recupera los giros extremos ni hereda velocidades planetarias. Se mantienen **Suave**, **Muy suave** y **Vista fija**; movimiento reducido sigue proponiendo Vista fija.

Ocho encuadres alternados: **Tres cuartos, Rasante, Desde abajo, Cenital oblicuo, Contraluz, Detalle lateral, Ascenso y Descenso**, además de panorámicas. Cambian lado, iluminación, altura y distancia, no solo la velocidad. **Siguiente plano** propone otra toma conservando la pose y los límites de movimiento.

Si tenías guardado Muy suave/Vista fija en 0.12, se respeta tu elección: selecciona **Cámara → Cinemático · ágil** para probar el nuevo ritmo. La física y los relojes siguen independientes de la cámara.

**Verificación 0.13:** 93 pruebas pasan con WASM y con la referencia JS. Incluyen proporciones solares comunes, generador de fondo esférico sin costuras, límites de cámara y los ocho planos. `tests/browser-v13.mjs` comprueba radios de las mallas, fondo cargado, todos los tipos de toma, cambio manual sin salto, móvil y fondo embebido en `file://`. Se mantienen la prueba de confort (Muy suave/Fija/movimiento reducido) y la de producción sin HMR.

## Cámara cinematográfica de confort · 0.12 (histórico; ampliado en 0.13)

Se sustituye el Auto de 0.11, no solo su duración. El anterior heredaba directamente la traslación orbital de los planetas y no limitaba el giro; además elevaba todos los traslados con un arco. Una curva suave de posición no implica una orientación cómoda.

- **Muy suave** es el valor predeterminado: límite de orientación de 0,9°/s, giro de recorrido de 0,4°/s, variación vertical de 0,35°/s y dolly logarítmico de hasta 1,8%/s. Aceleración limitada y entrada progresiva; no se suman desplazamientos de planetas por fuera del controlador.
- **Suave** permite un recorrido algo más ágil, todavía limitado a 1,6°/s de orientación. **Vista fija** detiene exactamente la cámara; no pausa ni cambia la física. Los ajustes se conservan en este navegador.
- `prefers-reduced-motion` propone Vista fija cuando no hay una preferencia explícita guardada. Si se elige movimiento voluntariamente, aplica límites todavía menores.
- Planos **laterales**, **rasantes** (también bajo el plano orbital), **elevados** y panorámicas. Horizonte con eje Y estable; sin balanceo, temblores añadidos, oscilaciones sinusoidales ni cambios de FOV. El objetivo vertical no es una subida automática en cada transición.
- Visitas a vecinos, planos largos y asentamiento antes del siguiente destino. El planificador no acelera para cumplir un plazo. El movimiento de aproximación y la mirada se controlan por separado; los cuerpos que se mueven demasiado rápido se presentan en planos orbitales amplios, no se persiguen a toda velocidad.
- Se conserva la pose al entrar y se elimina la inercia pendiente de OrbitControls sin aplicar su último salto. No se recoloca de golpe la cámara al evitar la estrella.
- Esc, Salir, arrastre y rueda siguen cancelando Auto; los diálogos y pestaña oculta suspenden el recorrido. La física WASM y sus relojes no se modifican.

### Comprobaciones de movimiento

`npm run bench:camera` reproduce 120 segundos con los mismos dos objetivos móviles y pose inicial a 30/60/120 fps. En la prueba de 60 fps, el pico de giro baja de **34,48°/s** (0.11) a **0,43°/s** con Muy suave; el límite del controlador es 0,9°/s. El dato de esa escena no es una garantía médica ni implica que cualquier animación resulte cómoda para todas las personas. Vista fija sigue disponible en todo momento.

Las pruebas comprueban giro incluso con objetivos teletransportados/eliminados, traslación y aceleración normalizadas, pausa/reanudación, planos por encima y por debajo del plano orbital, y preferencias de movimiento reducido. Resultados: `tests/camera-comfort-benchmark.json` y `tests/browser-camera-comfort-results.json`.

Criterios consultados: [W3C · Animation from interactions](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions), [Xbox Accessibility Guideline 117 · Visual distractions and motion](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117), [Game Accessibility Guidelines · Camera movement](https://gameaccessibilityguidelines.com/avoid-or-provide-option-to-disable-any-difference-between-controller-movement-and-camera-movement/). Son referencias de diseño, no una certificación de accesibilidad del juego completo.

## Encuentros físicos y cámara Auto · 0.11

**Los planetas ya sentían fuerzas recíprocas; la limitación anterior eran los satélites prefijados.** Ahora estrellas, planetas y lunas entran juntos en el integrador WASM de doble precisión. No se añade una atracción visual ni un impulso al detectar proximidad.

- Cada luna conserva posición y velocidad reales. Solo se usa Kepler para inicializarla. La inicialización reparte el grupo sobre su baricentro, conservando posición y momento; cada masa cuenta una vez.
- Las fuerzas cambian excentricidad, plano, semieje y energía orbital. Un encuentro puede desviar un planeta, expulsarlo o acabar en contacto físico y fusión. Las trayectorias osculantes y las fichas muestran el estado actual. Los escapes se indican en la lista y con una guía abierta de color ámbar; es la cónica instantánea, no una predicción N-cuerpos del futuro.
- Un satélite liberado se convierte en cuerpo independiente, con el mismo identificador, nombre, masa, composición, posición y velocidad. No se manda al reservorio perdido. Una captura se clasifica por energía relativa negativa y distancia dentro de media región de Hill; no garantiza estabilidad permanente.
- Un planeta absorbido por una estrella no arrastra automáticamente lunas que estén fuera de la fotosfera. Las fusiones tampoco desplazan de golpe las lunas resueltas: vuelven a clasificarse según su estado físico.
- Guardados anteriores se migran una sola vez (modelo físico 11). La interpolación lunar se hace alrededor del anfitrión, no atravesando el planeta. Los relojes físico y evolutivo siguen separados; las lunas rápidas pueden limitar el tiempo físico avanzado bajo el mismo presupuesto de CPU.

### Tres experimentos comprobados

En **Sistemas de ejemplo**:

1. **Catapulta gravitatoria**: un mundo inicialmente ligado gana energía en un encuentro con un gigante y pasa a trayectoria de escape.
2. **Satélite perturbado**: el paso de un gigante separa una luna de su planeta; continúa como cuerpo independiente.
3. **Encuentro e impacto**: una aproximación menor produce contacto físico y fusión; desactiva Impactos ampliados para ensayar solo los radios físicos.

Usan las mismas ecuaciones y reglas del juego; solo se eligen condiciones iniciales. Se encuadran de cerca, con zoom suave de seguimiento, radios físicos en la vista local y 0,002 años/s para observar el encuentro. Así no se confunde el radio visual gigante de la vista general con un contacto físico. No son efemérides ni una simulación de sistemas reales.

### Auto cinematográfico original de 0.11 (sustituido por 0.12)

Pulsa **▶ Auto**, junto a Centrar. Recorre los planetas y alterna panorámicas, con traslaciones suaves, deriva de encuadre y un corredor de transición elevado. La cámara sigue posiciones actuales y no cambia masas, fuerzas ni el reloj solicitado.

- Arrastrar, rueda, Esc, Salir o seleccionar manualmente un cuerpo cancela Auto sin reiniciar la vista.
- Se suspende al abrir un diálogo u ocultar la pestaña. Puede seguir recorriendo un sistema con la física en pausa.
- Movimiento reducido: activación siempre explícita, recorrido más lento. Móvil: botón accesible en la barra horizontal de herramientas.
- Módulo de cámara independiente, sin Three.js ni dependencias físicas; pruebas de continuidad, cuerpos ausentes, pausas, vueltas completas y distancia a la estrella.

**Verificación 0.11:** 88 pruebas pasan tanto con el backend WASM como con la referencia JS. Incluyen expulsión de planeta ligado, liberación de satélite, fusión física, conservación de masa/momento, estabilidad de luna aislada, persistencia, interpolación y continuidad/seguimiento de cámara. `tests/browser-v11.mjs` comprueba los tres experimentos, Auto, pausa en diálogos, control manual, móvil y `file://`; resultado en `tests/browser-v11-results.json`. También se mantienen las pruebas de química, producción sin HMR y carga de 216 cuerpos.

**Límites:** Hill y energía de dos cuerpos son clasificadores locales dentro de un sistema de muchos cuerpos, no una prueba de captura permanente. No mareas, resonancias tratadas de forma especial, hidrodinámica ni relatividad. Colisiones perfectamente inelásticas; energía cinética no conservada en fusiones, masa y momento sí. Las órbitas lunares muy rápidas ralentizan el reloj efectivo antes que saltarse precisión. La separación visual de lunas sigue ampliada para que puedan verse.

## WASM por defecto · 0.10

Política del proyecto: el cálculo numérico costoso utiliza **WebAssembly dentro de workers**. La interfaz sigue en JavaScript y el dibujo en WebGL/Three.js; convertir el DOM o trasladar comandos gráficos a WASM no reduce por sí mismo el coste de GPU.

- **Nuevo núcleo físico C / Float64:** fuerzas recíprocas N-cuerpos, límites temporales por caída libre y tránsito, detección de contactos y kick/drift de velocity-Verlet. Conserva los mismos pasos, unidades, radios, masas de lunas y reglas de conservación. No usa `fast-math`, importaciones WASI ni aproximaciones de cuerpos lejanos.
- Empaquetado una vez por lote; posiciones, velocidades y aceleraciones permanecen en memoria lineal durante los subpasos. Solo se sincronizan con JavaScript al resolver un contacto o terminar el lote. Fusiones, química y evolución conservan sus reglas existentes en JS.
- Instancia independiente dentro del worker, sin SharedArrayBuffer, hilos WASM ni cabeceras COOP/COEP. Los binarios van embebidos en el bundle: compatible con GitHub Pages y `JUGAR.html`.
- Backend de ejecución: `wasm-worker`, sin fallback automático a física JavaScript. Un fallo de compilación/inicio deja un aviso visible. El JS se conserva como referencia explícita para pruebas y comparaciones.
- Núcleo de física: 1.787 bytes, arena fija de 8 MiB, capacidad de 1.024 entradas (estrellas y lunas incluidas); las adiciones de la interfaz respetan ese límite. Generación de superficies ya usaba su propio núcleo WASM, progresivo y cancelable; conserva sus límites de resolución y liberación del worker tras mapas grandes.
- `window.biosfera.performance()` expone backend, memoria del núcleo, tiempos de restauración/gravedad/evolución, contadores gráficos y cola. Estos contadores no son una medida de tiempo GPU.
- `npm test` precarga el núcleo real para **toda** la batería. `npm run test:reference` comprueba la referencia JS. Las pruebas diferenciales verifican todos los presets, contactos, absorción, precisión y presupuestos; también se comprueban conservación, pérdidas de masa estelar, guardados y química.
- Recompilar física: `npm run build:physics`; superficies: `npm run build:generator`. Requiere Node 24 y el compilador opcional existente, o `WASM_CLANG` apuntando a Clang compatible. Ambos `.wasm` están versionados: los despliegues no necesitan recompilar C.

### Mediciones reproducibles

`npm run bench:wasm` alterna ambos motores sobre el mismo estado, 20 calentamientos y 60 muestras, seis subpasos y tiempo físico fijo. Incluye empaquetado/desempaquetado; sin presupuesto de pared que falsee la comparación. Resultados de esta máquina en `tests/wasm-benchmark.json`:

| Cuerpos | JS (mediana) | WASM (mediana) | Aceleración |
| --- | --- | --- | --- |
| 8 | 0,0262 ms | 0,0136 ms | 1,93× |
| 64 | 0,3730 ms | 0,1470 ms | 2,54× |
| 216 | 4,1003 ms | 1,2726 ms | 3,22× |

Son tiempos de **CPU del núcleo**, no FPS ni una promesa para cualquier dispositivo. El perfil Node previo concentra 182 muestras en `forcePass`, frente a 6 en `advanceGravity`: se migra el cálculo dominante, no indiscriminadamente toda la aplicación. La medición actual del generador ya WASM da 1.274 ms de CPU y 27.262.976 bytes de salida para un mapa 2048 px (`tests/generator-benchmark.json`), un trabajo puntual y progresivo frente a la gravedad recurrente. La generación de mapas de alta resolución y sus texturas siguen siendo costosas en CPU/memoria; WASM no elimina el coste de subirlas a la GPU. Los relojes físico/evolutivo, la calidad de mapas y la frecuencia de dibujo siguen separados. En saturación, el mismo presupuesto de CPU puede producir más tiempo físico avanzado: no se confunde una reducción de tiempo por subpaso con menor consumo total garantizado.

Prueba Chromium local con WebGL por software y 216 cuerpos (`tests/browser-wasm-performance-results.json`): backend WASM, arena 8 MiB, cola máxima observada 1 (límite 1), frame principal mediano 1,2 ms y p95 8,6 ms en la última regresión; 819 texturas, 99.058 triángulos y 270 llamadas de dibujo. Son contadores/costes de esta prueba, no VRAM exacta ni FPS de una GPU real. Pruebas HTTP, móvil y `file://` verifican física WASM, superficies, guardado/carga y química sin errores.

## Química y habitabilidad · 0.9

- **Crear cinturones:** abre Añadir materia. Selecciona una mezcla rocosa, metálica, carbonácea o rica en hielo; pulsa los elementos de la tabla periódica completa (118 elementos) y edita los porcentajes **en masa**. Deben sumar 100%; Normalizar redistribuye los pesos. Después pulsa Enjambre de asteroides. El mismo editor se aplica a polvo y cuerpos planetarios; las nubes de gas usan su mezcla H/He propia.
- **Mezcla conservativa:** cada cuerpo lleva su inventario elemental. En una fusión se usa `(fracciónA × masaA + fracciónB × masaB) / masaTotal`, no una media simple. La fragmentación homogeneiza ambos restos y dispersa el 4% de esa mezcla. Polvo y gas transportan su composición a la acreción. Las lunas heredan la mezcla del anfitrión sin crear elementos. El reservorio perdido conserva masa global, pero no se sigue su inventario elemental acumulado.
- **Aspecto:** la familia procedural y las paletas usan composición, masa y temperatura: metal, carbono, roca, hielo, agua potencial, magma o bandas gaseosas. Semillas estables; claves de caché sensibles al estado químico/térmico. La galería artística conserva sus familias explícitas; los mapas reales del Sistema Solar se conservan hasta que ese cuerpo recibe material o colisiona. Un impacto invalida también el clima de referencia.
- **Habitabilidad:** el explorador ordena los planetas por un índice **0–100, no porcentaje de probabilidad ni detección de vida**. Pulsa uno para ver composición, temperatura, zona habitable y motivos. Combina masa, temperatura superficial estimada, inventario potencial de agua, presencia elemental CHNOPS y excentricidad. Usa distancia actual a la estrella principal; no integra irradiación de compañeras ni cambios climáticos retardados.
- **Límites:** el inventario potencial de agua es un máximo estequiométrico de H/O, no una prueba de moléculas H₂O: los elementos pueden estar ligados a otros compuestos. El invernadero y la retención atmosférica son supuestos pedagógicos, no una atmósfera simulada. Sin presión, química molecular, escape de gases, radiación, actividad estelar, mareas, desintegración de isótopos ni ecosistemas. La composición global no determina la atmósfera. La evaluación se limita a superficies y no descarta océanos bajo hielo.
- **Referencias solares:** albedo e incremento de temperatura de invernadero redondeados para Mercurio, Venus, Tierra y Marte; mezclas elementales globales orientativas, no datos observacionales de cada planeta. Partidas antiguas migran a mezclas predeterminadas; el guardado y el worker preservan los nuevos inventarios.
- **Base científica del alcance:** [NASA · Zona habitable](https://science.nasa.gov/exoplanets/habitable-zone/). Se revisaron catálogos abiertos de elementos (p. ej. [periodic-table](https://github.com/andrejewski/periodic-table)); no se añade dependencia porque solo hacen falta nombres, símbolos y números atómicos. La lógica de mezcla y juego es específica de Biosfera y reutiliza su motor existente.

## Física y evolución 0.8

- **Masa gravitatoria actual, no inicial.** La masa de nacimiento solo gobierna la trayectoria evolutiva aproximada. El integrador, los elementos orbitales, períodos e intervalos de Hill usan la masa actual; las absorciones incorporan también la masa de planeta y lunas. El radio por sí solo no aumenta ni reduce la gravedad exterior a igual masa/distancia.
- **Vientos lentos y eyección rápida distintos.** Masa, luminosidad y radio evolucionan suavemente durante la fase gigante; el remanente no mantiene la gravedad de su progenitor. En órbitas ligadas dominadas por una estrella, el operador secular adiabático conserva aproximadamente a × (Mestrella + Mcuerpo) y la excentricidad, sin reiniciar fases. Evita comprimir millones de años de viento en un único impulso del reloj orbital. La eyección rápida de una supernova sí puede liberar planetas; no se añade una patada artificial a sus velocidades.
- **No fusiones remotas.** Los cuerpos ya resueltos con posición/velocidad no se fusionan por compartir un semieje próximo. Solo por contacto físico, salvo la demostración Impactos ampliados (activada al arrancar desde 0.13.1). Las nubes siguen condensándose con tasas ilustrativas. El antiguo mecanismo de acreción estadística solo queda para cuerpos todavía no inicializados dinámicamente.
- **Conservación.** Las fusiones y absorciones ponderan el momento por masa de planeta y sus lunas; los volúmenes de sólidos se suman. La materia absorbida se registra en la estrella, no como materia desaparecida. El balance contabiliza por separado materia añadida, materia dispersada, masa estelar expulsada y masa incorporada. La energía cinética no se conserva en choques perfectamente inelásticos. El reservorio dispersado no se integra como partículas; no es un sistema cerrado para energía/momento.
- **Compañeras activas.** Las estrellas compañeras participan en la misma integración recíproca; se dibujan sus posiciones integradas, no círculos decorativos. Alfa Centauri parte de una configuración jerárquica esquemática (A/B local y Próxima lejana), no efemérides precisas. No se calcula su aportación térmica a planetas.
- **Nuevo experimento:** Sistemas de ejemplo → Evolución y pérdida de masa. Una estrella solar entra en fase gigante con dos planetas exteriores; velocidad inicial 100 Ma/s. Ficha estelar muestra masa gravitatoria, masa expulsada y radio físico. Evolución pausa el reloj estelar y la condensación, no la gravedad.
- **Partidas antiguas:** las órbitas guardadas con gravedad de progenitor se migran una sola vez al nuevo modelo; no se vuelve a aplicar el ajuste al pasar por el worker. No se puede reconstruir el detalle histórico de materia que versiones antiguas registraron como dispersada.
- **Diagnóstico:** `window.biosfera.physicalDiagnostics()` devuelve energía de masas puntuales, momento lineal/angular y error de balance de masa. Comparar energía solamente sin cambios de masa, contactos ni adiciones. `tests/stellar-dynamics.test.js` comprueba fuerza de remanentes, invariancia con radio, pérdida lenta/rápida, conservación y binaria.
- **Límites:** trayectorias estelares y tasas de viento pedagógicas, no modelos MESA; viento isotrópico, sin patadas del remanente ni supernova hidrodinámica. El operador secular solo se aplica a órbitas ligadas dominadas por una estrella; en encuentros múltiples la pérdida de masa y los dos relojes no constituyen una solución secular rigurosa. No mareas, relatividad ni lunas N-cuerpos individuales.
- Base física: [NASA · masa y gravedad de agujeros negros](https://science.nasa.gov/universe/10-questions-you-might-have-about-black-holes/), [Veras et al. · evolución orbital ante pérdida de masa](https://arxiv.org/abs/1107.1239).

## Generador procedural 0.7

- **No selección de bitmaps para mundos ficticios.** `planet-genome.js` asigna parámetros completos a partir de una semilla de 32 bits persistente por cuerpo y sistema. Se conservan al guardar, cargar y cruzar el worker de física. Se migran también partidas antiguas de forma determinista. Solo los cuerpos marcados explícitamente como referencia conservan cartografía real.
- **Núcleo C → WASM:** `native/planet-kernel.c`, compilado en `planet-kernel.wasm` (sin importaciones WASI ni funciones del anfitrión). Ruido de valor multiescala con domain-warp, placas esféricas Voronoi y convergencia aproximada, relieve ridged, relajación térmica, cráteres geodésicos con cuenca y borde, calibración del nivel del mar, temperatura por latitud/altura, humedad/biomas, hielos y lava, chorros zonales y vórtices gaseosos. Son procesos de síntesis artística inspirados en geología; no simulación científica completa ni prueba de vida biológica.
- **Mapas independientes:** color hasta 4K, normales/relieve/rugosidad/emisión hasta 2K y nubes hasta 1K. Semillas completas: no se limitan a ocho variantes. En móvil se limita la resolución a 2K.
- **Generación progresiva y cancelable:** 128 → 512 → 1K → 2K → 4K, solo la vista principal se refina por completo. Trabajo en un worker aparte, pausas cooperativas y cancelación al cambiar de cuerpo. Se libera la arena WASM al terminar el refinado de alta resolución. Texturas pequeñas en caché acotada; sin generación numérica síncrona en el hilo de renderizado.
- **Geometría por cámara:** esferas compartidas de 16/48/96/192 segmentos según radio aparente, tanto al seguir como al hacer zoom manual. Solo dos cuerpos ocupan el nivel máximo simultáneamente; los otros cercanos siguen en 96 segmentos (error de silueta subpíxel). Los embriones y cuerpos de masa suficiente son redondos; los asteroides pequeños pueden ser irregulares. Se evita que la cámara entre en una esfera o que el plano cercano la corte.
- **Prueba visual:** Sistemas de ejemplo → Galería procedural. Diecinueve familias forzadas para explorar el generador; cada una sigue teniendo semillas y parámetros distintos. Nueva superficie cambia la semilla sin tocar la masa, la trayectoria ni los satélites.
- **Compilar el núcleo:** `npm run build:generator`. Usa Clang/wasm-ld para Linux x64 del paquete opcional `@lasm/emscripten-linux-x64`, extraído a `.toolchain/` y verificado por SHA-256. Se puede definir `WASM_CLANG` con la ruta absoluta de otro Clang con backend wasm32. El binario WASM ya está incluido: jugar o compilar la web no requiere reconstruirlo ni descargar el compilador en el navegador.
- **Entrega:** el WASM se integra como recurso inline dentro del worker compilado. Funciona por portal y mediante JUGAR.html sin red. Los mapas reales que siguen utilizándose se mantienen locales; los antiguos paquetes de mundos ficticios quedan archivados como fuentes pero ya no seleccionan las superficies de ficción.
- **Verificación:** `npm test`, `tests/browser-v07.mjs` (HTTP y file://), `tests/browser-performance.mjs`. La generación numérica se mide separada del coste de renderizado.

## Escalas y biblioteca visual 0.6

- La transformación de distancias ahora hace corresponder la superficie física estelar con su radio visible. Una órbita exterior no entra dentro de la malla ampliada de la estrella. El radio de colisión evoluciona con la fase estelar (incluidos remanentes, aproximados) y se comprueba la posición actual, no solo el semieje inicial.
- Interpolación de dirección sobre la esfera con radio interpolado: no hay atajos rectos por el centro entre dos muestras orbitales. Las guías se recortan en 3D y se enmascaran sobre la silueta de la fotosfera para no dibujar líneas encima de la superficie. Los tránsitos de planetas por delante y las ocultaciones detrás se conservan: no son colisiones físicas.
- Cuerpos, anillos y órbitas lunares limitan su tamaño visual al espacio disponible junto a la fotosfera. La física sigue usando radios físicos; el tamaño visible no cambia la gravedad.
- Biblioteca local de **31 mapas base**: nueve superficies del Sistema Solar, dieciséis mundos ficticios, cinco capas de nubes y la fotosfera solar. Fuentes: Solar System Scope / INOVE (CC BY 4.0, datos NASA procesados) y los paquetes royalty-free de Textures for Planets. Créditos, modificaciones y enlaces en el juego y THIRD_PARTY_LICENSES.txt.
- Tierra, Luna y Marte: color hasta 4096×2048. Resto de superficies: 2000×1000 o 2048×1024, sin agrandado artificial. Vista general en 512 px, móviles hasta 2K; normales terrestres de la fuente y mapas de material derivados. El relieve derivado del color es artístico, no topografía validada.
- Mapas ficticios elegidos de forma estable por nombre, con familias rocosas, glaciales, volcánicas, biomas y gigantes distintos. Las apariencias de exoplanetas siguen siendo artísticas; no demuestran presencia de vida ni agua.
- Imágenes comprimidas locales y cargadas bajo demanda, sin generación de grandes texturas en CPU durante el juego. La exportación JUGAR.html integra también las imágenes en su interior para seguir abriendo sin servidor. Ese archivo es más grande; el portal descarga solo los recursos que necesita.
- Pipeline opcional de recursos (requiere Pillow): `python scripts/fetch-textures.py` y `python scripts/prepare-textures.py`. Originales en assets/textures y assets/source-packs; derivados y procedencia en assets/planet-library y assets/texture-manifest.json. No es necesario ejecutar este pipeline para jugar o compilar.

## Rendimiento 0.5

- Gravedad y acreción ejecutadas en un Web Worker dedicado, separado del worker de texturas y del hilo de renderizado. Sin SharedArrayBuffer ni requisitos de aislamiento entre orígenes.
- Un único trabajo de física en vuelo, sin cola de recuperación. Los cambios de sistema, adiciones, satélites y pausas invalidan resultados anteriores mediante generaciones: no pueden sobrescribir una edición reciente. Guardar usa el último estado físico aceptado, no la interpolación visual.
- Perfiles Física: **Equilibrada** (hasta 30 Hz, presupuesto cooperativo 8 ms), **Ahorro** (15 Hz, 4 ms; predeterminado móvil), **Máximo ritmo** (45 Hz, 12 ms). Son límites/objetivos, no garantías de tiempo real: se acaba el subpaso en curso antes de ceder. Con mucha carga se ralentiza el reloj simulado, nunca se agranda artificialmente el paso para alcanzar el tiempo perdido.
- Fuerzas, estimación de paso y candidatos de contacto comparten un recorrido de pares. Se reutilizan las aceleraciones entre pasos Verlet y se evitan asignaciones en el bucle interno. Continúan calculándose fuerzas mutuas exactas entre todos los sólidos; no se ha sustituido por órbitas prefijadas ni por una aproximación de cuerpos lejanos.
- Interpolación de posiciones y fase orbital solo para renderizar. Geometría sencilla a distancia y detallada al seguir un cuerpo. Se reutilizan las líneas de órbitas y se muestran hasta 48 trayectorias prioritarias, refrescadas como máximo cada 700 ms; todos los cuerpos conservan su gravedad y su ficha en la lista.
- Medición reproducible de este entorno (`node scripts/benchmark-gravity.mjs`, 30 muestras tras calentamiento, 216 cuerpos, avance 1/30 año): mediana anterior **15,995 ms**, optimizada **4,373 ms**. Es una medición del núcleo, no una promesa de FPS ni una medición del ordenador del usuario. Resultados guardados en `tests/gravity-baseline.json` y `tests/gravity-optimized.json`.
- `window.biosfera.performance()` ofrece métricas ligeras de cola, worker y coste del render para diagnóstico. No inicia cálculos ni modifica el universo.

## Novedades 0.4

- **Gravedad mutua real:** estrella y sólidos ejercen fuerzas newtonianas recíprocas. Integración Velocity-Verlet con paso limitado por escalas orbitales y encuentros próximos; posiciones y velocidades se guardan. La estrella también responde, aunque se renderiza el sistema en su marco. La gravedad depende de masa y separación, no de densidad a igual masa.
- **Trayectorias variables:** líneas de órbitas osculantes calculadas desde posición y velocidad actuales; pueden cambiar o convertirse en trayectorias de escape. La ficha muestra velocidad, excentricidad y semieje actual. Las líneas no son predicciones N-cuerpos a largo plazo.
- **Dos relojes:** el selector Órbitas controla años orbitales por segundo. El reloj muestra el tiempo realmente integrado; si se alcanza el presupuesto de pasos se ralentiza, no se salta tiempo. La barra Ma/s sigue controlando procesos evolutivos estadísticos, no millones de años de integración gravitatoria.
- **Probar perturbaciones:** abre Encuentro gravitatorio y selecciona Viajero. Compara su excentricidad y trayectoria al pasar junto al gigante Atlas. El escenario es ficticio, preparado para demostrar la perturbación. También se puede añadir un Cuerpo planetario individual con hasta 300 M⊕. En observación sigue habiendo gravedad; Evolución activa/desactiva el reloj estelar y los procesos de materia.
- **Contactos físicos y ampliados:** radios físicos estimados para estrella y sólidos. Desde 0.13.1 Impactos ampliados arranca activado y usa mallas de tamaño exagerado solo como demostración; desactívalo para los contactos físicos. Desde 0.8 ningún sólido ya resuelto dinámicamente se fusiona por el mecanismo estadístico. La fusión dinámica combina masa, posición y velocidad; no se modela hidrodinámica de impactos.
- **Texturas HD:** mapas esféricos deterministas generados con ruido simplex, color de hasta 4096×2048 al seguir un cuerpo (2048×1024 en móviles), relieve y rugosidad separados, cráteres con cuenca y borde, costas, hielo, lava emisiva y bandas turbulentas. Nubes independientes y anillos de alta frecuencia. También se texturizan cuerpos menores. Son superficies artísticas, no mapas reales del Sistema Solar.
- **Carga progresiva:** vista general en 512 px; cálculo de alta resolución en Web Worker. Solo se conserva un conjunto de alta resolución, que se descarga al salir del seguimiento. No depende de imágenes remotas ni de servicios de IA. La cámara encuadra el hemisferio iluminado para inspeccionar el material.
- **Límites:** desde 0.11 las lunas también se integran como masas independientes; compañeras integradas con condiciones iniciales aproximadas. No se resuelven mareas, relatividad ni dinámica de gas. La evolución estelar y la acreción estadística permanecen aproximadas. El integrador no constituye una herramienta científica de efemérides.

## Verificación

```sh
npm test
CHROMIUM_PATH=/ruta/a/chrome node tests/browser-v04.mjs
```

Las pruebas cubren fuerzas recíprocas, conservación de energía en órbitas repetidas, desviación frente a un control sin gigante, impactos físicos y persistencia de estados dinámicos. Las pruebas de navegador comprueban texturas 4K, acercamientos, perturbación orbital en vivo y controles.

## Correcciones 0.3

- Añadir polvo, gas o asteroides activa automáticamente la evolución en los sistemas de ejemplo; ya no quedan congelados en observación.
- Detección de contactos de sólidos en 3D, con barrido entre fotogramas para no saltarse impactos rápidos. Los cuerpos se fusionan, conservan masa y generan destello inmediato y bitácora. Solo los encuentros estadísticos muestran una aproximación dramatizada. Los contactos de juego usan radios visuales ampliados: no son colisiones a escala física real ni un integrador N-cuerpos. Un cruce en pantalla por perspectiva no implica un contacto.
- Audio desbloqueado en la primera interacción, con un botón para silenciarlo y una prueba audible al volver a activarlo. Mezcla de impacto reforzada y diagnóstico del estado Web Audio.
- Radios visibles de planetas adaptados al espacio libre entre órbitas; lunas dentro de una franja propia, ordenadas por su distancia física y con órbitas locales visibles. Las distancias físicas de las fichas no cambian.
- Regresiones: `npm test` y `node tests/browser-v03.mjs`. La prueba de navegador mide una señal Web Audio no nula y reproduce Sistema Solar + añadir materia; un escenario guardado determinista verifica contactos sin depender del algoritmo estadístico.

## Funciones 0.2

- **Impactos visibles:** eyección de partículas incandescentes y polvo, con destello breve y sin anillos de onda desde 0.13.1. Los contactos detectados generan el efecto en su punto de contacto; los eventos estadísticos heredados conservan una aproximación ilustrativa. Máximo de efectos simultáneos para evitar saturación. El contador incluye todos los impactos aunque no todos generen un efecto.
- **Audio opcional:** pulsa «Activar sonido» para habilitar sonificación de impactos con Web Audio. Mismo botón para silenciar. Frecuencia y duración varían con la masa; mezcla limitada y sin descargas de audio. El espacio es vacío: esto es un recurso expresivo, no propagación acústica física. Requiere interacción para que el navegador permita audio.
- **Explorador lateral:** cuerpos con nombres inventados persistentes, búsqueda, satélites anidados y fichas con masa, radio estimado, órbita, período, temperatura y número de lunas. El listado puede desplazarse. En presets se conservan los nombres reales.
- **Planetas detallados:** superficies esféricas procedurales con océanos, continentes, nubes, cráteres, hielo o lava; gigantes con bandas y tormentas; Saturno con anillos. Son representaciones artísticas, no mapas ni inferencias sobre la superficie de exoplanetas. Iluminación día/noche desde la estrella.
- **Seguimiento:** selecciona un cuerpo con un clic o desde la lista; pulsa «Acercar y seguir». La cámara se aproxima animadamente y acompaña al cuerpo, también a una luna. Puedes orbitar y ajustar zoom durante el seguimiento. «Salir del seguimiento» libera la cámara; «Centrar» vuelve al sistema. La animación respeta la preferencia del dispositivo de reducir movimiento.
- **Atlas:** «Sistemas de ejemplo» permite cargar Sistema Solar, Alfa Centauri centrado en Próxima b, TRAPPIST-1 o un vivero ficticio de mundos. Los ejemplos reales arrancan en observación: se animan órbitas sin acreción. Añadir materia activa «Evolución» automáticamente; también puedes cambiarla manualmente. Cambiar de sistema sustituye el actual; puedes guardarlo antes.
- **Satélites:** los impactos aptos pueden crear lunas con masa tomada del planeta. También puedes pulsar «Crear satélite» desde su ficha para preparar un escenario. Cada planeta admite hasta cuatro lunas, con semieje físico comprobado entre un límite de Roche aproximado y 0,35 radios de Hill. Si no cabe una órbita estable, se rechaza. Los satélites heredados de una fusión se transfieren y revalidan; los inestables se contabilizan como materia dispersada. No se crea masa adicional.
- **Persistencia:** guardar/cargar incluye nombres, lunas, clase estelar y sistema. Se pueden cargar partidas 0.1; reciben nombres si no tenían. Una ranura manual por navegador; no se guarda audio ni cámara de seguimiento.

## Controles

Arrastrar: orbitar · rueda/pellizco: zoom · clic en cuerpo o lista: inspeccionar · espacio: pausa. En móvil, «Añadir materia» despliega las herramientas y el seguimiento oculta temporalmente el explorador para dejar ver el planeta.

La formación dura 8 segundos y resume 3 Ma. Añade polvo, asteroides o gas ajustando la masa (M⊕) y distancia (UA). La velocidad controla la evolución en Ma/s; la animación orbital usa un reloj independiente para poder observarla. Durante el seguimiento reduce su ritmo automáticamente.

## Alcance científico

- Unidades internas: Ma, UA, masas solares para estrellas, terrestres para sólidos.
- Órbitas de sólidos integradas por gravedad newtoniana de N cuerpos; lunas integradas con N cuerpos desde 0.11. No se resuelven mareas, hidrodinámica, química ni atmósferas. Compañeras con gravedad activa; no se añade su contribución a la temperatura.
- La condensación y captura de gas usan tasas ilustrativas; la captura asume gas comóvil con el núcleo. Los sólidos dinámicos solo colisionan por contacto. Fusiones dinámicas conservan masa y momento lineal; impactos rápidos pueden dispersar masa hacia un reservorio explícito. Las lunas se incluyen en el balance de masa.
- Polvo → poblaciones de planetesimales → embriones (≥0,005 M⊕) → protoplanetas (≥0,1 M⊕). Umbrales de interfaz, no definiciones astronómicas universales. Los planetas conocidos de los presets se etiquetan como planetas, incluido Mercurio. El gas se captura en núcleos ≥10 M⊕ o se dispersa.
- Vida estelar aproximada: 10.000 Ma × M^-2,5. Evolución discreta a gigante roja y enana blanca (<8 M☉), estrella de neutrones o agujero negro. No modelos de evolución detallados ni supernova hidrodinámica. La integración usa la masa actual estelar, incluye viento isotrópico lento y eyección rápida aproximada; no patadas de supernova. Los datos personalizados de estrella de presets sustituyen la estimación de masa y luminosidad genérica.
- Radios visibles ampliados; distancias orbitales comprimidas mediante una función monótona. Las fichas distinguen semieje inicial y semieje osculante actual; los períodos se basan en valores físicos, no en el tamaño visual. Separaciones y tamaño aparente de lunas también están ampliados; los períodos visuales se hacen legibles, no a escala temporal.
- Zona habitable aproximada 0,95–1,67 × √L UA. Temperatura de equilibrio 278 × L^0,25 / √a K (albedo cercano a 0,3, sin atmósfera). No habitabilidad confirmada ni vida biológica.
- **Ejemplos reales:** semiejes y masas medios redondeados, fases aleatorias, no efemérides actuales. Incluyen una selección de lunas del Sistema Solar, no un catálogo completo. El escenario de Alfa Centauri se centra en Próxima b; A/B se indican como lejanas en posiciones esquemáticas, fuera de escala, con gravedad recíproca activa pero sin pretender reproducir la dinámica observada del sistema triple. No se añaden lunas hipotéticas a los exoplanetas de los presets.
- Máximo orientativo de 220 representantes sólidos y una compañera añadida manualmente. El preset Alfa Centauri contiene dos compañeras predefinidas.

## Desarrollo

```sh
npm install --include=dev
npm run dev -- --port 5173
npm test
npm run standalone
```

`npm run build` genera `dist/` para un servidor HTTP. `npm run standalone` genera también `JUGAR.html`.

Pruebas de navegador:

```sh
npx playwright install chromium
node tests/browser-v02.mjs
```

Opcionalmente usa `CHROMIUM_PATH` para un Chromium ya instalado. `BIOSFERA_URL` permite probar otro servidor o un archivo local. Las capturas se escriben en `tests/`. Las pruebas del modelo incluyen conservación de masa, migración de partidas antiguas, transferencia/estabilidad de lunas y presets.

## Referencias

- [NASA · formación planetaria](https://science.nasa.gov/astrobiology/learning-resources/alp/how-did-our-solar-system-form/)
- [NASA · estrellas](https://science.nasa.gov/exoplanets/stars/)
- [NASA · comparación de planetas del Sistema Solar](https://solarsystem.nasa.gov/planet-compare/)
- [NASA · Próxima Centauri b](https://science.nasa.gov/exoplanet-catalog/proxima-centauri-b/)
- [NASA Exoplanet Archive · TRAPPIST-1](https://exoplanetarchive.ipac.caltech.edu/overview/TRAPPIST-1)
- [Agol et al. 2021 · parámetros TRAPPIST-1](https://iopscience.iop.org/article/10.3847/PSJ/abd022/meta)
- [Three.js](https://threejs.org/) · licencia incluida en THIRD_PARTY_LICENSES.txt.

## Portal y proxy HTTP

El portal sirve la compilación (`dist/`) con `npm run preview -- --port 5173 --strictPort`, no el servidor de desarrollo. En la ruta del portal se observó un módulo sin la exportación esperada y fallos del WebSocket HMR; la causa concreta de la transformación en el proxy no se ha verificado. La prueba `tests/portal-build.mjs` simula además un proxy que elimina los parámetros de consulta. En producción, el worker ya está empaquetado dentro del JS y el CSS se entrega como recurso independiente: no hay parámetros especiales ni cliente HMR. Después de un cambio, ejecutar `npm run standalone` y recargar el portal. El servidor de preview sigue leyendo los nuevos archivos de dist sin cambiar de ruta o puerto.
