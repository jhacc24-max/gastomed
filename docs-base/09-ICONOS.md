---
documento: Íconos — tipos, librerías y set de la app
version_base: 2.2
app: "{{NOMBRE_APP}}"
libreria_elegida: "{{lucide | tabler | iconoir | phosphor | heroicons | material | remix | bootstrap | fluent | streamline | noto}}"
tipo_de_icono: "{{1 Lineal … 14 3D con vida (ver §2)}}"
estilo_elegido: "{{ej.: phosphor-duotone}}"
modo_oscuro: "{{variante oscura del tipo (§2d)}}"
plataformas: "{{web / PWA · Android · Windows}}"
icono_app: "{{cómo es el ícono de la app}}"
revisado_con_reglas: "{{pendiente}}"
ultima_actualizacion: "{{AAAA-MM-DD}}"
---

# 09 · Íconos

> **Para qué sirve:** elegir **un** tipo de ícono para la app y armar su set antes de diseñar, para que todas las pantallas hablen el mismo idioma visual.
> **Referencia:** `referencias/ref-05-estilos-iconos.png` (estilos de la v1). Miniatura 3D: `referencias/ref-08-miniatura-3d.mp4`.
> **Vista en vivo:** el artefacto "Selector de íconos · v2" o `selector/selector-iconos.html` del repo público **jhacc24-max/iconos** (las apps ya no guardan una copia). Muestra los 14 tipos con 11 librerías libres y la colección propia Miniatura 3D, con 145 conceptos (incluye autos y motos, botica, florería, restaurante, delivery y caja). Ahí eliges tipo, librería, color, tamaño, acabado y animación, pruebas cada tipo en fondo claro y oscuro, armas el ícono de la app y copias la lista y el código para web, Android y Windows.
> **Para Claude:** el selector pesa 9 MB: **nunca se lee**, solo se abre en el navegador. Lo que vale es el §7 de este documento. Los archivos de los íconos (web, Android y Windows) se generan con `iconos.mjs` del repo iconos (skill iconos), no a mano.

---

## 1. Cómo se usa

1. En **"1 · Tipo de ícono"** elige uno de los 14 tipos (cada tarjeta muestra la misma casa en ese estilo) y, si tiene, su **variante**.
2. En **"Librería del dibujo"** elige de qué librería sale el dibujo. Solo aparecen las compatibles con el tipo: las de línea para Lineal, las de relleno para Sólido y los tipos con relleno, las de línea para Neón y Línea luminosa, y las de dos tonos para Duotono. La nota indica cuántos de los 145 conceptos tiene cada una.
3. Ajusta tamaño, grosor (Lucide, Tabler, Iconoir, Hugeicons y Solar Línea), color (una paleta o multicolor por categoría), **acabado** (ninguno, círculo, squircle, sólido o neumorfismo), **fondo de prueba** (claro u oscuro), **animación** (30 o "Automática") y **disparar con** (tocar, pasar el mouse o ambos).
4. Toca los íconos que necesita tu app; quedan en **"Mi set"** y se ven en el celular de vista previa.
5. Copia **"Lista para 09-ICONOS"** y pégala en el §7 de este documento. **"Código React"**, **"Android"** (VectorDrawable para Compose), **"Windows"** (XAML para WinUI), **"CSS del tipo"** (con su variante oscura) e **"Instalación"** dan lo necesario para programar en las tres plataformas.
6. En **"3 · Ícono de la app"** elige concepto, dibujo y fondo, revisa las vistas (Android, Android temático, Windows, favicon, PWA y splash) y descarga el paquete .zip (§2e).

## 2. Los 14 tipos de ícono (todos sin placa de fondo)

En la v2 se unieron los tipos que se veían casi iguales: ahora son **variantes** dentro de un mismo tipo, y se eligen en "Variante" debajo de las tarjetas.

| N.º | Tipo | Variantes | Cómo se construye | Úsalo en… | Cuidado con |
|---|---|---|---|---|---|
| 1 | **Lineal** | — | Solo contornos de 1.5 a 2 px | Casi todo; en la barra de navegación, a color | A 16 px o sobre color usa 2 px |
| 2 | **Sólido** | — | Figura rellena de un color | Activos, botones, íconos chicos | Todo sólido pesa |
| 3 | **Duotono** | — | Dibujo + capa del mismo color al 20 % | Accesos y estadísticas | Bajo 20 px no se ve el segundo tono |
| 4 | **Plano a color** | Plano · Sombra larga (antes 9 Material) · Cartón (antes 7) | Multicolor sin volumen (Fluent Emoji Flat; sombra larga con Flat Color Icons) | Categorías, accesos, educación, comida casera (cartón) | Usa sus propios colores, no los de la paleta |
| 5 | **3D** | Volumen · Isométrico (antes 8) | Multicolor con volumen, luz y sombra (Fluent Emoji 3D); isométrico gira al pasar el dedo | Onboarding, logros, accesos destacados | Es imagen: máximo 6–8 por pantalla; isométrico desde 32 px |
| 6 | **Degradado** | Suave · Brillante (antes 10) | El dibujo relleno de tres colores; brillante suma brillo y resplandor | IA, fintech, marcas jóvenes | Bajo 24 px no se aprecia; pocos por pantalla |
| 7 | **Arcilla** · nuevo (reemplaza a Vidrio 3D) | — | El mismo glifo relleno con volumen suave tipo plastilina: capa de grosor abajo, cuerpo con degradado pastel de la paleta y brillo arriba. Sin forma ni placa detrás | Apps amigables, educación, bienestar, delivery, onboarding | Necesita 28 px o más; no en barras de navegación |
| 8 | **Miniatura 3D** | — | Objetos de juguete modelados en 3D (colección propia, 147) | Selectores de opción, catálogos por rubro, delivery | Imagen: mínimo 40 px |
| 9 | **Ilustrado** · nuevo (reemplaza a Placa de color) | — | Ícono ilustrado a color con contorno oscuro y detalles (**Streamline Plump Color**), sin fondo; 90 de 145 conceptos (los que faltan se ven en Plano a color) | Categorías, tarjetas, estados vacíos, onboarding, landing pages | Licencia **CC BY 4.0**: dar crédito a Streamline |
| 10 | **Sticker** · nuevo | — | Ícono multicolor recortado con borde blanco, sombra y giro leve; se endereza al pasar el dedo | Estados vacíos, logros, onboarding, mensajes, marcas juveniles | Grande (40 px o más); pocos por pantalla |
| 11 | **Neón** · nuevo | — | Solo el tubo de luz del ícono con su halo, **sin letrero ni fondo**; animación "Encender" | Bares y restaurantes de noche, gaming, promociones | Se luce más en modo oscuro; no para textos chicos |
| 13 | **Línea luminosa** · nuevo | — | Glifo de línea con degradado de la paleta y un halo de luz suave, sin fondo | Fintech, IA, tecnología, landing pages | Se luce más en modo oscuro; no en textos chicos |
| 14 | **3D con vida** · nuevo | — | El emoji 3D de Fluent entra cayendo y rebotando, y se mece al pasar el dedo | Accesos rápidos, logros, bienvenida (cuando Animado no tiene el concepto) | Con "reducir movimiento" queda quieto |
| 12 | **Animado** · nuevo | — | Emoji animado con mucho detalle (**Noto Animated Emoji**, Google, Lottie) que se anima al aparecer y al tocar; 55 de los 145 conceptos (el resto se ve en 3D) | Reacciones, logros, éxito, carrito, bienvenida: lo que en Telegram son los emoji animados | Licencia **CC BY 4.0**: dar crédito a Google; pesa ~40 KB por ícono, usar pocos; con "reducir movimiento" queda quieto |

Los tipos **4, 5, 8, 10 y 12 son multicolor** (traen sus colores). Los demás toman el color de la paleta o de la categoría.

**Sobre los íconos de Telegram:** sus stickers y emoji animados son propios de Telegram y no se pueden usar en otras apps. El tipo 12 da el mismo efecto (detalle, volumen y movimiento) con un set abierto, y el tipo 9 reproduce el estilo de sus íconos de ajustes. Para animaciones a medida existe Rive (motor abierto, MIT) y archivos Lottie propios.

## 2c. Tipo 8 · Miniatura 3D en detalle

Referencia: `referencias/ref-08-miniatura-3d.mp4` (los vehículos Ride, Bajaji y Boda; los accesos Home, Work y Gym; los avatares de "My drivers").

**Receta del estilo (para mantener la coherencia al crear nuevos):**

| Rasgo | Valor |
|---|---|
| Forma | Objeto real simplificado como juguete o maqueta: volúmenes redondeados, pocos detalles, proporciones algo achatadas |
| Vista | 3/4 desde adelante a la izquierda, unos 30° desde arriba; los objetos planos (tarjetas, documentos, botones) se paran mirando casi de frente |
| Material | Mate (rugosidad 0.5–0.7), sin reflejos de plástico; vidrios oscuros y metales con brillo suave |
| Luz | Una luz principal suave desde arriba a la izquierda, relleno cálido tenue desde la derecha y luz ambiente de estudio |
| Sombra | Sombra de contacto difusa debajo del objeto, ya incluida en la imagen |
| Color | Base sobria (blanco roto, beige, gris, negro) + **un acento** (rojo, verde, azul, amarillo) solo donde da significado |
| Fondo | Transparente; en claro va directo, en oscuro con la luz suave detrás (§2d) |
| Tamaño | 40–64 px en la interfaz (44 px base); la imagen mide 512 × 512 px |

**Archivos:** `miniatura-3d/<id>.webp` del repo iconos, con el mismo id que el concepto del selector (`home.webp`, `cart.webp`…). Extras del video: `car.webp` (auto), `mototaxi.webp`, `moto.webp` y `briefcase.webp` (maletín). **Rubros (v2, 47 nuevos):** llave, herramientas, aceite, llanta, motor, velocímetro, combustible, timón, casco · consulta, inyección, botiquín, termómetro, curita, receta, bebé · flor, tulipán, maceta, tijeras, moño · café, cocina, pizza, sándwich, huevo, pan, sopa, helado, torta, vino, jugo, carta, atención · delivery, bicicleta, mapa, navegar, tiempo, entregado, balanza, carretilla, calculadora, efectivo, descuento, imprimir, montacargas.

**Crear un ícono nuevo** (por ejemplo, una zapatilla para StockZap): en `miniatura-3d/generador/` del repo iconos está el modelado de los 147 íconos (`modelos.js`, con three.js) y la página que los renderiza (`render.html`). Se le pide a Claude: *"Agrega al generador de Miniatura 3D un modelo de {{objeto}} siguiendo la receta del §2c de 09-ICONOS y renderízalo"*. El modelo usa los mismos materiales, cámara y luz, así que queda igual al resto.

**Uso en la interfaz:** como en el video, brillan en **selectores de opción** (tarjetas con el objeto grande, nombre y dato debajo, y una barra que marca la opción activa) y en **chips de acceso rápido** (objeto pequeño + texto). Animaciones sugeridas al tocar: `icon-lift` (Elevar) o `icon-jelly` (Gelatina).

## 2d. Modo oscuro (todas las apps)

Toda app tiene modo claro y oscuro, así que cada tipo trae su variante oscura. El selector la muestra con **"Fondo de prueba: Oscuro"** y el **"CSS del tipo"** la incluye dentro de `@media (prefers-color-scheme:dark)`.

| Tipo | En modo oscuro |
|---|---|
| 1 Lineal · 2 Sólido | Color de la escala clara (`--tone-200`), no el 800 |
| 3 Duotono | Trazo en `--tone-300`; la capa al 20 % se mantiene |
| 4 Plano a color (y sombra larga) | Conservan sus colores; superficie oscura con algo de luz (no negro puro). Material: sombra larga negra al 42 % |
| 5 3D (volumen e isométrico) | Sombra negra al 55–60 % y un borde de luz de 1 px para que el volumen no se pierda; lados del isométrico más oscuros |
| 6 Degradado (suave y brillante) | Degradado un poco más brillante y el resplandor más fuerte (se ve mejor que en claro) |
| 4 Plano · variante Cartón | Se oscurece el cartón (brillo 0.84), no se invierte; sombra negra |
| 7 Arcilla | Degradado un tono más oscuro y sombra negra |
| 8 Miniatura 3D | Luz de estudio suave detrás (círculo blanco al 18 %) y borde de luz; la sombra de contacto ya viene en la imagen |
| 9 Ilustrado | Sin cambios: trae sus colores |
| 10 Sticker | El borde blanco se mantiene (es el sticker); sombra negra |
| 11 Neón | Núcleo casi blanco y halo con el tono 300 |
| 13 Línea luminosa | Halo más fuerte |
| 14 3D con vida | Igual que 5 3D: borde de luz y sombra negra |
| 12 Animado | Sin cambios: el emoji trae sus colores |
| Acabados | Círculo y squircle con `--tone-900`; sólido con `--tone-400` e ícono oscuro; neumorfismo con su par oscuro (#22252C) |

## 2e. Ícono de la app (Android, Windows, web y PWA)

Se arma en la sección **"3 · Ícono de la app"** del selector, con el mismo dibujo y la paleta de la app, y se descarga como .zip:

| Plataforma | Piezas | Reglas |
|---|---|---|
| Android | Adaptable 108 dp: fondo, dibujo y **capa monocroma** (Android 13, ícono temático); `mipmap-anydpi-v26/ic_launcher.xml`; clásico y redondo 48 dp de mdpi a xxxhdpi; Play Store 512 | El dibujo dentro de la zona segura de 66 dp (el celular recorta con círculo, squircle o gota) |
| Windows | `app.ico` con 16, 24, 32, 48, 64 y 256 px; logos MSIX 44, 71, 150, 310, 310×150 y 50 (×1 y ×2) | Placa con esquinas suaves para que se vea en tema claro y oscuro. Tauri: `src-tauri/icons/` |
| Web | `favicon.ico` (16, 32, 48) y `favicon.svg`; `apple-touch-icon` 180 sin transparencia; `theme-color` para claro y oscuro | A 16 px el dibujo va más grande (78 %) para que se lea |
| PWA | `icon-192/512` (any) y `maskable-192/512` | En maskable el dibujo va dentro del 80 % central |

Alternativas por línea de comandos, desde un PNG de 1024 px: `npx @capacitor/assets generate` (Android e iOS), `npx tauri icon` (Windows con Tauri) y `npx @vite-pwa/assets-generator` (PWA).

## 2b. Acabados (contenedor)

El acabado es solo para el menú y la barra (regla: fuera del menú el ícono va sin fondo). En el selector está en "Acabado (contenedor)".

| Acabado | Cómo se ve | Úsalo en… |
|---|---|---|
| **Ninguno** | El ícono solo | Listas, barras, botones, texto |
| **Círculo / Squircle** | Fondo suave `--tone-100` | Menú y accesos rápidos del menú |
| **Sólido** | Fondo `--tone-800` con ícono blanco | La acción principal del menú o la barra |
| **Neumorfismo** | Relieve del mismo color que el fondo; se hunde al seleccionar | Controles grandes (música, domótica). El fondo de la pantalla debe ser `--neu` |

**Reglas de tipos y acabados:**
1. **Un tipo de ícono por app** para el contenido. La barra de navegación, los botones pequeños y los campos de formulario van **siempre a color** (Lineal a color, Duotono o Plano a color, el activo en Sólido) y entran en las 3 propuestas de íconos que se le dan al usuario para elegir.
2. Los tipos 4–14 se usan en íconos de **contenido** (regla del usuario: un ícono se ve solo, sin placa ni forma detrás; la única excepción es el menú): accesos rápidos, categorías, tarjetas, onboarding, estados vacíos y logros.
3. Área táctil mínima de **44 px**, sea cual sea el tipo o el acabado.
4. El ícono debe tener **contraste AA** con su fondo. Neón y Línea luminosa son excepciones conocidas: compénsalas con color o tamaño.
5. El código de cada tipo y acabado, con los colores elegidos y su variante oscura, sale del botón **"CSS del tipo"**. Los tipos 6, 7, 11 y 13 usan el SVG de la librería como **máscara**; 4, 5, 9, 10 y 14 son imágenes de color; el 12 usa Lottie (`lottie-react`, `lottie-react-native`, `lottie-compose` en Android, `lottie-web` en PWA o Tauri); en React Native se hacen con `react-native-svg` (`<Mask>` y `<LinearGradient>`); en Android (Compose) con `Brush` y `BlendMode.SrcAtop` sobre el ícono, y en Windows con un `LinearGradientBrush` en el `Fill` del `Path`.

## 3. Librerías disponibles (todas libres para uso comercial)

| Librería | Estilos en el selector | Íconos totales | Licencia | Grosor ajustable | Web (React) | Móvil (React Native) | Observaciones |
|---|---|---|---|---|---|---|---|
| **Lucide** | Línea | 1 600+ | ISC | Sí | `lucide-react` | `lucide-react-native` | Muy completa y consistente. No tiene versión rellena: el activo se marca con la píldora de fondo. No trae logos de marcas. |
| **Tabler** | Línea, Relleno | 5 900+ | MIT | Sí | `@tabler/icons-react` | `@tabler/icons-react-native` | La más grande. Su set relleno está incompleto (72 de 96 conceptos). Trae logos de marcas, incluido WhatsApp. |
| **Iconoir** | Línea | 1 600+ | MIT | Sí | `iconoir-react` | `iconoir-react-native` | Trazo fino y elegante; ideal para moda y marcas. |
| **Phosphor** | Fina, Ligera, Regular, Gruesa, Relleno, Duotono | 1 500+ por peso | MIT | Por peso (6) | `@phosphor-icons/react` | `phosphor-react-native` | La más flexible: el mismo ícono en 6 pesos. Incluye comida, salud y marcas. **Recomendada como base.** |
| **Heroicons** | Línea, Relleno, Mini | 320+ | MIT | No | `@heroicons/react` | `react-native-heroicons` | Pocos íconos y de gran calidad. **No tiene** comida, ejercicio, pulso ni agua (91 de 96 conceptos). |
| **Material** | Contorno, Redondeado, Anguloso, Relleno, Bicolor | 2 100+ por estilo | Apache 2.0 | No | `@mui/icons-material` | `@expo/vector-icons` | La opción de Google; se ve "Android". Tiene 5 estilos del mismo ícono. |
| **Remix** | Línea, Relleno | 3 000+ | Apache 2.0 | No | `@remixicon/react` | SVG + `react-native-svg` | Pares de línea y relleno muy completos, más logos de marcas. |
| **Bootstrap** | Línea, Relleno | 2 000+ | MIT | No | `react-bootstrap-icons` | SVG + `react-native-svg` | Estilo clásico de web, con marcas. |
| **Fluent Emoji** (Flat, Color, 3D) | Tipos 4, 5, 7 y 8 (multicolor) | 3 100+ | MIT (Microsoft) | No | `@iconify/react` + `@iconify-json/fluent-emoji-flat` / `fluent-emoji`; 3D: `@lobehub/fluent-emoji-3d` | SVG con `react-native-svg`; 3D como imagen | Cada parte con su color. 89 de 96 conceptos (no tiene menú, cuadrícula, "más", QR, código de barras, gráfico circular ni tabla). |
| **Flat Color Icons** | Tipo 9 (multicolor) | 330+ | MIT (Icons8) | No | `@iconify/react` + `@iconify-json/flat-color-icons` | SVG con `react-native-svg` | Estilo material de colores planos. 68 de 96 conceptos. |
| **Fluent System** (Microsoft) | Línea, Relleno | 1 800+ (en 2 pesos) | MIT | No | `@fluentui/react-icons` | SVG + `react-native-svg` | **Es el estilo nativo de Windows 11.** 130 de 145 conceptos. Sin logos de marcas. Repo activo (dic 2026). |
| **Hugeicons** (set gratis) | Línea redondeada | 4 600+ gratis | MIT | Sí | `@hugeicons/react` + `@hugeicons/core-free-icons` | `@hugeicons/react-native` | Trazo suave y moderno; 144 de 145 conceptos. Trae WhatsApp. La versión Pro es de pago: usar solo la gratis. |
| **Solar** | Línea, Relleno, Duotono | 1 200+ por estilo | **CC BY 4.0** (dar crédito) | Sí (línea) | `@iconify/react` + `@iconify-json/solar` | SVG + `react-native-svg` | Duotono muy bonito para accesos y estadísticas; 130 de 145. Poner el crédito al autor en la app. |
| **Miniatura 3D** (colección propia) | Tipo 12 | 147 (96 conceptos + 4 del video + 47 de rubros) | Del kit | No | `<img src="/iconos/home.webp">` | `<Image source={require(...)} />` | Modelos 3D propios; si falta uno, se crea con el generador (§2c). |
| **Emoji** | Nativo | 3 700+ | Unicode | — | — | — | Se ve distinto en cada sistema operativo. |

**Android y Windows nativos (todas las librerías):** el botón **"Android"** exporta un VectorDrawable por ícono (`res/drawable/ic_*.xml`, con `android:tint` para claro y oscuro) y el botón **"Windows"** un `Path` de XAML con `ThemeResource`. Así no se depende de que la librería tenga paquete para Compose o WinUI. Material también existe como `androidx.compose.material:material-icons-extended`.

**Para revisar antes de cada proyecto:** MingCute (Apache 2.0, línea y relleno redondeados) y librerías animadas abiertas como lucide-animated (`pqoqubbw/icons`, MIT) y AnimateIcons (MIT): sirven de idea para animaciones por partes. Estado revisado en GitHub el 25-dic-2026: Lucide, Tabler, Fluent, Iconoir, Hugeicons e Iconify con cambios en diciembre; Heroicons (mayo) y Remix (abril) más quietos; Phosphor core con su último cambio en enero.

## 4. Recomendación por tipo de app

| Tipo de app | Estilo sugerido | Por qué |
|---|---|---|
| Inventario y tiendas (StockZap) | Phosphor Regular + Relleno para activos, o Duotono en accesos rápidos | Tiene caja, QR, código de barras, almacén y camión, con pares de línea y relleno |
| Nutrición y salud (NutriApp) | Phosphor Regular o Material Redondeado | Tiene comida, fruta, agua, pulso y medicina, con trazo amable |
| Finanzas | Lucide o Tabler, línea a 1.5 px | Sobrio y preciso; el grosor ajustable da elegancia |
| Fitness | Phosphor Gruesa + Relleno | Enérgico y legible en movimiento |
| Logística | Tabler Línea | Más variedad de transporte, rutas y mapas |
| Moda y marcas | Iconoir Línea a 1.5 px | Fino y editorial |
| IA y productividad | Lucide Línea | Neutro, moderno y muy completo |
| Apps con WhatsApp | Phosphor, Tabler, Remix o Hugeicons | Traen el logo oficial de WhatsApp (Lucide, Heroicons, Material, Fluent y Solar no) |
| Repuestos de autos y motos | Phosphor Regular/Relleno o Miniatura 3D en el catálogo | Phosphor tiene llanta, motor, velocímetro, timón, combustible y moto; Miniatura 3D para elegir categoría |
| Botica | Phosphor Regular o Material Redondeado | Receta, botiquín, termómetro, inyección y curita en las dos |
| Florería | Phosphor Duotono o Solar Duotono | Flor, tulipán y maceta con dos tonos se ven delicados |
| Restaurante y desayunos | Phosphor Relleno, Tabler o Miniatura 3D en el menú | Café, huevo, pan, sopa, pizza y helado; Miniatura 3D para la carta |
| Apps para Windows | Fluent System | Se ve como Windows 11 y tiene par Línea/Relleno |

## 5. Reglas (todas las apps)

1. **Una sola librería y un solo estilo base por app.** Mezclar librerías se nota: cambian el grosor, las puntas y las proporciones.
2. **Activo = relleno del mismo ícono.** En la barra de navegación y en los favoritos, el estado inactivo usa línea y el activo usa relleno de la misma librería. Pares completos: Phosphor (regular/fill), Heroicons (outline/solid), Material (outlined/filled), Remix (line/fill) y Bootstrap (line/fill). Con Lucide e Iconoir, el activo se marca con la píldora de fondo (`label-slide`).
3. **Tamaños fijos:** 16 px junto a texto, 20 px en listas y chips, **24 px estándar** (barra, botones), 28–32 px en accesos rápidos. Más grande que eso ya es una ilustración, no un ícono.
4. **Grosor según el texto:** a 24 px, entre 1.5 y 2 px. Debe parecerse al peso de la tipografía (texto de 400–500 → 1.5; de 600–700 → 2).
5. **Área táctil mínima de 44 × 44 px**, aunque el ícono mida 20.
6. **Un ícono solo, sin texto, necesita `aria-label`.** En la barra de navegación, la pestaña activa siempre muestra su nombre.
7. **El color sale de roles:** `--text-2` para inactivo, `--nav-active` para activo, `--accent` para acciones, o el color de categoría (`08-PALETAS` §5) para tipos de actividad. Nunca un hex suelto.
8. **Contenedores:** sin contenedor en barras y listas densas; **círculo o squircle** con fondo `--tint` en accesos rápidos y tarjetas; **sólido** solo para la acción principal.
9. **Logos de marcas** (WhatsApp, Google): usar el ícono oficial de la librería, sin cambiar su forma, y respetar las normas de la marca.
10. **En el código**, importar cada ícono por nombre (`import { House } from …`) para que solo se incluyan los que se usan; si no hay componente, usar el sprite SVG que exporta el selector.

## 6. Animaciones al tocar un ícono

Se prueban en el selector ("Animación al tocar") y están definidas en `07-MOTION-DESIGN.md`. **"Automática"** (opción base) asigna a cada ícono la animación que mejor comunica su acción.

| Grupo | Animación | Qué hace | Para qué íconos |
|---|---|---|---|
| Respuesta | `icon-press` · Hundir | Se encoge a 0.78 y rebota a 1.08 | Botones, agregar, cerrar, confirmar (la base de todo toque) |
| Respuesta | `icon-pop` · Pop | Crece ×1.3 y vuelve con resorte | Guardar, favorito, éxito |
| Respuesta | `icon-jelly` · Gelatina | Se aplasta y estira como gelatina | Carrito, caja, billetera: objetos que "reciben" algo |
| Movimiento | `icon-bounce` · Rebote | Salta y rebota dos veces | Inicio, descargar, ubicación |
| Movimiento | `icon-lift` · Elevar | Sube 9 px con sombra y se asienta | Buscar, subir, tarjetas destacadas |
| Movimiento | `icon-flip` · Giro 3D | Gira una vuelta completa en 3D | Desbloquear, monedas, voltear algo |
| Movimiento | `icon-swing` · Balanceo | Se balancea colgado desde arriba | Campana, llamada |
| Movimiento | `icon-wiggle` · Sacudir | Se sacude de lado a lado | Eliminar, error, advertencia, bloqueado |
| Movimiento | `icon-tada` · ¡Tada! | Se encoge, crece y tiembla celebrando | Regalo, anuncio, logro |
| Movimiento | `icon-fly` · Despegar | Sale volando en diagonal y vuelve a su lugar | Enviar, compartir, envío |
| Específica | `icon-spin` · Girar | Una vuelta completa | Actualizar, ajustes |
| Específica | `icon-beat` · Latido | Late dos veces | Me gusta, pulso, música |
| Específica | `icon-draw` · Dibujar | El trazo se dibuja de principio a fin (solo tipo Lineal) | Éxito, onboarding |
| Efecto | `icon-ring` · Ondas | Dos anillos de color se expanden desde el ícono | Confirmar, micrófono, reproducir |
| Efecto | `icon-echo` · Eco | Una copia del ícono crece y se desvanece | Cámara, capturar |
| Efecto | `icon-burst` · Estallido | 10 partículas salen disparadas alrededor (multicolor en los tipos de color) | Me gusta, favorito, logros |
| Efecto | `icon-shine` · Brillo | Un destello de luz cruza el ícono, recortado a su forma | Rápido, IA, ideas, premium |

| Nuevo | `icon-assemble` · Ensamblar | Las piezas del dibujo llegan volando y encajan | Recibos, pedidos, recetas, mapa |
| Nuevo | `icon-chain` · Trazo en cadena | Cada trazo se dibuja uno tras otro (solo Lineal) | Rutas, tendencias, gráficos |
| Nuevo | `icon-liquid` · Llenar | Un líquido con ola sube dentro del ícono | Agua, aceite, combustible, batería, café, jugo |
| Nuevo | `icon-tilt` · Inclinar 3D | Se inclina en perspectiva y vuelve con resorte | Herramientas, velocímetro, tarjetas |
| Nuevo | `icon-land` · Aterrizar | Cae y se aplasta al tocar el piso | Ubicación, casco, balanza, huevo |
| Nuevo | `icon-stamp` · Sello | Baja grande como un sello y se asienta | Éxito, entregado, descuento, botiquín |
| Nuevo | `icon-glow` · Resplandor | Brilla con el color del ícono dos veces | Idea, conexión, consulta |
| Nuevo | `icon-orbit` · Órbita | Un punto da la vuelta alrededor del ícono | Idioma, flor, cargando corto |
| Nuevo | `icon-confetti` · Confeti | Papelitos de colores saltan y caen | Torta, efectivo, logros grandes |
| Nuevo | `icon-drive` · Arrancar | Vibra como motor, sale disparado y vuelve | Auto, moto, delivery, envío, carretilla |
| Nuevo | `icon-vibrate` · Vibrar | Tiembla rápido | Llamar, anuncio, motor, impresora, tiempo |
| Nuevo | `icon-glitch` · Falla RGB | Parpadeo con colores corridos | Error, tecnología |
| Nuevo | `icon-flicker` · Encender | Parpadea como un tubo que prende | Tipo Neón (es su automática) |

**Asignación automática:** me gusta → latido + estallido · favorito → pop + estallido · campana → balanceo · llamar, anuncio, motor, impresora y tiempo → vibrar · actualizar, ajustes, llanta, pizza y navegar → girar · eliminar, advertencia y bloqueado → sacudir · error → falla RGB · desbloquear, monedas y carta → giro 3D · enviar y compartir → despegar · envío y vehículos → arrancar · confirmar → hundir + ondas · éxito y entregado → sello + ondas · carrito, caja, billetera y pan → gelatina · regalo, anuncio, moño y cocina → ¡tada! · torta y efectivo → confeti · agua, batería, aceite, combustible y bebidas → llenar · recibo, pedido, receta y mapa → ensamblar · ruta y tendencia → trazo en cadena · idea y conexión → resplandor · buscar y subir → elevar · rápido e IA → brillo · cámara → eco · el resto → hundir.

**Por tipo:** en Neón la automática es Encender; en Sticker, Inclinar 3D; en Animado se reproduce su propia animación Lottie.

**Disparar con:** en celular, al tocar. En escritorio se puede animar también al pasar el mouse (como las librerías animadas de tipo lucide-animated); se elige en el selector y queda anotado en el §7.

**Reglas:** una sola animación por toque (salvo las combinaciones de la tabla), duración máxima de 1,2 s, nunca en bucle, y todas se desactivan con "reducir movimiento". En Android (Compose) se hacen con `Animatable` y `graphicsLayer`; en Windows (WinUI) con un `Storyboard` sobre `ScaleTransform`; si la app de Windows es PWA o Tauri, con el mismo CSS.

## 7. Set de esta app

Se eligen entre 3 propuestas (skill iconos). Pega aquí lo que copia el selector ("Lista para 09-ICONOS"):

- Librería: **{{}}** · estilo **{{}}**
- Tipo de ícono: **{{1–14}}** · acabado: {{}} · color: {{una paleta / multicolor}}
- Barra de navegación, botones chicos y campos: {{Lineal a color / Duotono / Plano a color}}, siempre a color
- Tamaño base: {{24}} px · grosor {{}} · contenedor: {{}} · animación al tocar: {{}}
- Color: paleta `{{}}` · modo oscuro: {{variante del §2d}}

| Concepto | Id | Nombre en la librería | Categoría |
|---|---|---|---|
| {{Inicio}} | `home` | `{{house}}` | Navegación |

## 8. Cambios respecto a la base
{{}}
