<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ágora | Configurador y Simulador de Bot WhatsApp</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: #1e293b;
      --border: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #10b981;
      --accent-dark: #059669;
      --wa-bg: #0b141a;
      --wa-bot: #202c33;
      --wa-user: #005c4b;
    }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 16px; }
    .container { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 380px; gap: 20px; }
    @media (max-width: 900px) { .container { grid-template-columns: 1fr; } }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
    h1 { font-size: 1.25rem; margin: 0 0 6px; color: var(--accent); }
    h2 { font-size: 1rem; margin: 16px 0 8px; border-bottom: 1px solid var(--border); padding-bottom: 4px; color: #e2e8f0; }
    p.sub { margin: 0 0 14px; font-size: 0.85rem; color: var(--muted); }
    label { display: block; font-size: 0.8rem; color: var(--muted); margin: 8px 0 4px; }
    input, textarea {
      width: 100%; background: #0f172a; border: 1px solid var(--border);
      color: var(--text); border-radius: 8px; padding: 9px 10px; font-size: 0.9rem;
    }
    textarea { resize: vertical; min-height: 60px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .btn {
      background: var(--accent); color: #052e16; border: none; border-radius: 8px;
      padding: 10px 14px; font-weight: 700; cursor: pointer; font-size: 0.9rem; width: 100%; margin-top: 12px;
    }
    .btn:hover { background: var(--accent-dark); color: #fff; }
    .btn-sec { background: #334155; color: #fff; }
    .btn-sec:hover { background: #475569; }
    /* Simulador WhatsApp */
    .phone { background: var(--wa-bg); border: 2px solid #334155; border-radius: 22px; overflow: hidden; display: flex; flex-direction: column; height: 600px; position: sticky; top: 16px; }
    .wa-header { background: #202c33; padding: 12px 14px; font-weight: 600; font-size: 0.92rem; display: flex; align-items: center; justify-content: space-between; }
    .wa-header span { font-size: 0.72rem; color: var(--accent); display: block; font-weight: 400; }
    .wa-chat { flex: 1; padding: 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; }
    .msg { max-width: 85%; padding: 8px 11px; border-radius: 10px; font-size: 0.85rem; line-height: 1.35; white-space: pre-wrap; }
    .msg.bot { background: var(--wa-bot); align-self: flex-start; border-top-left-radius: 2px; }
    .msg.user { background: var(--wa-user); align-self: flex-end; border-top-right-radius: 2px; }
    .wa-btns { display: flex; flex-direction: column; gap: 5px; margin-top: 6px; }
    .wa-btn {
      background: #2a3942; color: #53bdeb; border: 1px solid #3b4a54; border-radius: 8px;
      padding: 7px; font-size: 0.82rem; cursor: pointer; text-align: center; font-weight: 600;
    }
    .wa-btn:hover { background: #374752; }
    .wa-input { background: #202c33; padding: 8px; display: flex; gap: 6px; }
    .wa-input input { border-radius: 20px; border: none; background: #2a3942; }
    .wa-input button { background: var(--accent); border: none; border-radius: 50%; width: 38px; height: 38px; cursor: pointer; font-weight: 700; }
    .export-box { margin-top: 12px; font-family: monospace; font-size: 0.78rem; min-height: 160px; }
  </style>
</head>
<body>

<div class="container">
  <!-- PANEL IZQUIERDO: FORMULARIO -->
  <div class="card">
    <h1>Ágora Programaciones · Panel de Bot</h1>
    <p class="sub">Completá los datos del cliente, probá el bot en vivo a la derecha y copiá el bloque CONFIG para Cloudflare Workers.</p>

    <h2>1. Datos básicos y ubicación</h2>
    <div class="grid-2">
      <div>
        <label>Nombre del emprendimiento</label>
        <input id="negocio" value="Estudio Bella" />
      </div>
      <div>
        <label>Rubro</label>
        <input id="rubro" value="Estética y belleza" />
      </div>
    </div>
    <label>Dirección / Zona / Referencia</label>
    <input id="direccion" value="Av. Mitre 450, Brandsen (frente a la plaza)" />
    <label>Link de Google Maps</label>
    <input id="maps" value="https://maps.google.com/?q=Brandsen" />
    <label>Envíos o servicio a domicilio</label>
    <input id="envios" value="Solo en local con turno previo." />

    <h2>2. Horarios y atención</h2>
    <div class="grid-2">
      <div>
        <label>Días y horarios</label>
        <input id="horarios" value="Lunes a sábado de 9:00 a 19:00 hs" />
      </div>
      <div>
        <label>Dinámica</label>
        <input id="dinamica" value="Con turno previo" />
      </div>
    </div>

    <h2>3. Servicios / Productos principales (1 por línea: Nombre | Precio | Detalle)</h2>
    <textarea id="items">Lifting de pestañas | $18.000 | Dura 45 min, incluye tinte
Perfilado de cejas | $9.500 | Dura 25 min con diseño personalizado
Combo Mirada Perfecta | $25.000 | Lifting + perfilado de cejas</textarea>
    <label>Link a catálogo web o promo vigente</label>
    <input id="catalogo" value="https://agora95.github.io/ejemplo" />

    <h2>4. Formas de pago y cierre</h2>
    <label>Medios de pago</label>
    <input id="pagos" value="Efectivo, transferencia y Mercado Pago" />
    <label>Dato a pedir para cerrar</label>
    <input id="cierre" value="Decime tu nombre y qué día/horario preferís para dejarte agendada." />

    <h2>5. Palabras detonantes extra del rubro (separadas por coma)</h2>
    <input id="triggersExtra" value="lifting, cejas, pestañas, combo, seña" />

    <button class="btn" onclick="generarConfig()">Generar bloque CONFIG para Cloudflare</button>
    <button class="btn btn-sec" onclick="resetSimulador()">Reiniciar chat de prueba</button>
    <textarea id="exportOut" class="export-box" readonly placeholder="Acá va a aparecer el código CONFIG listo para copiar..."></textarea>
  </div>

  <!-- PANEL DERECHO: SIMULADOR WHATSAPP -->
  <div class="phone">
    <div class="wa-header">
      <div>
        <div id="botTitle">Asistente Ágora de Estudio Bella</div>
        <span>En línea · Modo Coexistence</span>
      </div>
      <button onclick="simularAudio()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:0.72rem;cursor:pointer;">🎤 Probar audio</button>
    </div>
    <div class="wa-chat" id="chatBox"></div>
    <div class="wa-input">
      <input id="userMsg" placeholder="Escribí 'hola quiero', 'precio'..." onkeydown="if(event.key==='Enter') enviarMsg()" />
      <button onclick="enviarMsg()">➤</button>
    </div>
  </div>
</div>

<script>
  let pausadoHumano = false;

  const TRIGGERS_BASE = [
    "hola quiero", "info", "informacion", "precio", "precios",
    "cuanto sale", "cuanto cuesta", "valor", "horario", "horarios",
    "ubicacion", "direccion", "donde estan", "donde quedan",
    "turno", "turnos", "disponibilidad", "catalogo", "lista",
    "presupuesto", "cotizar", "envio", "envios", "formas de pago", "menu"
  ];

  function getConfigObj() {
    const rawItems = document.getElementById("items").value.split("\n").map(l => l.trim()).filter(Boolean);
    const items = rawItems.map((line, i) => {
      const [nombre = "", precio = "", detalle = ""] = line.split("|").map(s => s.trim());
      return { id: "item_" + (i + 1), nombre, precio, detalle };
    });
    const extra = document.getElementById("triggersExtra").value
      .split(",").map(s => s.trim().toLowerCase()).filter(Boolean);

    return {
      NOMBRE_NEGOCIO: document.getElementById("negocio").value.trim(),
      RUBRO: document.getElementById("rubro").value.trim(),
      DIRECCION: document.getElementById("direccion").value.trim(),
      MAPS_URL: document.getElementById("maps").value.trim(),
      ENVIOS: document.getElementById("envios").value.trim(),
      HORARIOS: document.getElementById("horarios").value.trim(),
      DINAMICA: document.getElementById("dinamica").value.trim(),
      CATALOGO_URL: document.getElementById("catalogo").value.trim(),
      PAGOS: document.getElementById("pagos").value.trim(),
      MSG_CIERRE: document.getElementById("cierre").value.trim(),
      ITEMS: items,
      TRIGGERS_EXTRA: extra,
      TRIGGERS_BASE: TRIGGERS_BASE
    };
  }

  function addBubble(text, who = "bot", buttons = []) {
    const box = document.getElementById("chatBox");
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;
    if (buttons.length) {
      const wrap = document.createElement("div");
      wrap.className = "wa-btns";
      buttons.forEach(b => {
        const btn = document.createElement("button");
        btn.className = "wa-btn";
        btn.textContent = b.title;
        btn.onclick = () => procesarEntrada(b.id, b.title);
        wrap.appendChild(btn);
      });
      div.appendChild(wrap);
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function enviarMsg() {
    const input = document.getElementById("userMsg");
    const txt = input.value.trim();
    if (!txt) return;
    input.value = "";
    procesarEntrada(txt, txt);
  }

  function simularAudio() {
    addBubble("🎤 Nota de voz (0:14)", "user");
    if (pausadoHumano) return;
    addBubble("¡Hola! Todavía no puedo escuchar audios 😊 Escribime en texto qué necesitás (por ejemplo: precio, turnos o ubicación) y te ayudo al instante.");
  }

  function procesarEntrada(idOrText, displayLabel) {
    const cfg = getConfigObj();
    document.getElementById("botTitle").textContent = "Asistente Ágora de " + cfg.NOMBRE_NEGOCIO;
    addBubble(displayLabel, "user");

    if (pausadoHumano) {
      addBubble("(Bot en pausa: estado pausado_humano activo. Ahora responde el dueño desde WhatsApp Business.)", "bot");
      return;
    }

    const t = idOrText.toLowerCase();

    // Detectar comprobante o pase a humano
    if (t === "btn_humano" || t.includes("comprobante") || t.includes("transferi") || t.includes("persona")) {
      pausadoHumano = true;
      addBubble(`Perfecto 🙌 Ya derivé tu consulta a ${cfg.NOMBRE_NEGOCIO}. En breve te responden personalmente por este mismo chat.`);
      return;
    }

    // Menú de servicios
    if (t === "btn_servicios") {
      let lista = "Estas son las opciones principales:\n\n";
      cfg.ITEMS.forEach(it => {
        lista += `• *${it.nombre}* — ${it.precio}\n  ${it.detalle}\n`;
      });
      lista += `\nCatálogo / Promo: ${cfg.CATALOGO_URL}`;
      addBubble(lista, "bot", [
        { id: "btn_cerrar", title: "Quiero reservar / pedir" },
        { id: "btn_pagos", title: "Formas de pago" },
        { id: "btn_humano", title: "Hablar con una persona" }
      ]);
      return;
    }

    if (t === "btn_info") {
      addBubble(
        `📍 *Ubicación:* ${cfg.DIRECCION}\n🗺️ Maps: ${cfg.MAPS_URL}\n🚚 *Envíos:* ${cfg.ENVIOS}\n\n🕒 *Horarios:* ${cfg.HORARIOS}\n📌 *Atención:* ${cfg.DINAMICA}`,
        "bot",
        [
          { id: "btn_servicios", title: "Ver precios y servicios" },
          { id: "btn_humano", title: "Hablar con una persona" }
        ]
      );
      return;
    }

    if (t === "btn_pagos") {
      addBubble(`💳 *Medios de pago:* ${cfg.PAGOS}`, "bot", [
        { id: "btn_cerrar", title: "Quiero reservar / pedir" },
        { id: "btn_humano", title: "Hablar con una persona" }
      ]);
      return;
    }

    if (t === "btn_cerrar") {
      pausadoHumano = true;
      addBubble(`¡Genial! ${cfg.MSG_CIERRE}\n\n(A partir de acá el bot queda en pausado_humano para que cierres vos.)`);
      return;
    }

    // Chequear palabras detonantes
    const triggers = [...cfg.TRIGGERS_BASE, ...cfg.TRIGGERS_EXTRA, cfg.NOMBRE_NEGOCIO.toLowerCase()];
    const disparo = triggers.some(w => w && t.includes(w));

    if (disparo) {
      addBubble(
        `¡Hola! Soy el *Asistente Ágora de ${cfg.NOMBRE_NEGOCIO}* 🤖\n¿En qué te puedo ayudar hoy?`,
        "bot",
        [
          { id: "btn_servicios", title: "Precios y servicios" },
          { id: "btn_info", title: "Horarios y ubicación" },
          { id: "btn_humano", title: "Hablar con una persona" }
        ]
      );
    } else {
      addBubble("(No hubo palabra detonante: el bot NO responde para no molestar en chats personales.)");
    }
  }

  function resetSimulador() {
    pausadoHumano = false;
    document.getElementById("chatBox").innerHTML = "";
    const cfg = getConfigObj();
    document.getElementById("botTitle").textContent = "Asistente Ágora de " + cfg.NOMBRE_NEGOCIO;
    addBubble("Simulador listo. Probá escribir 'hola quiero', 'precio', 'lifting' o algo cotidiano como 'nos vemos mañana' para verificar que no se dispare.");
  }

  function generarConfig() {
    const cfg = getConfigObj();
    const out = `const CONFIG = ${JSON.stringify(cfg, null, 2)};`;
    document.getElementById("exportOut").value = out;
    navigator.clipboard?.writeText(out);
  }

  resetSimulador();
</script>
</body>
</html>
