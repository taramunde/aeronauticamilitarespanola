// Planos técnicos vectoriales SVG (Blueprints) por categoría de aeronave
window.AERO_BLUEPRINTS = (function () {
  const shapes = {
    caza_reactor: `
      <path d="M160 18 L170 55 L172 92 L248 134 L248 148 L172 132 L170 162 L205 182 L205 192 L166 184 L160 194 L154 184 L115 192 L115 182 L150 162 L148 132 L72 148 L72 134 L148 92 L150 55 Z" />
      <line x1="160" y1="18" x2="160" y2="194" stroke-dasharray="4 3" opacity="0.55" />
      <ellipse cx="160" cy="68" rx="6" ry="18" opacity="0.7" />
    `,
    reactor_entrenador: `
      <path d="M160 22 L169 56 L171 96 L242 114 L242 126 L171 120 L168 164 L202 180 L202 190 L164 182 L160 192 L156 182 L118 190 L118 180 L152 164 L149 120 L78 126 L78 114 L149 96 L151 56 Z" />
      <ellipse cx="160" cy="70" rx="6.5" ry="20" opacity="0.75" />
    `,
    caza_helice: `
      <path d="M160 26 L168 58 L169 86 L248 94 L248 112 L169 112 L166 164 L198 176 L198 186 L164 182 L160 192 L156 182 L122 186 L122 176 L154 164 L151 112 L72 112 L72 94 L151 86 L152 58 Z" />
      <line x1="138" y1="22" x2="182" y2="22" stroke-width="2.4" />
      <ellipse cx="160" cy="94" rx="5.5" ry="16" opacity="0.7" />
    `,
    biplano: `
      <rect x="66" y="72" width="188" height="24" rx="6" />
      <rect x="74" y="84" width="172" height="18" rx="5" stroke-dasharray="4 3" opacity="0.75" />
      <path d="M160 34 L168 62 L167 166 L196 176 L196 188 L160 184 L124 188 L124 176 L153 166 L152 62 Z" />
      <line x1="138" y1="30" x2="182" y2="30" stroke-width="2.4" />
    `,
    bombardero: `
      <path d="M160 22 L171 54 L172 82 L276 102 L276 118 L172 114 L169 166 L212 180 L212 192 L160 184 L108 192 L108 180 L151 166 L148 114 L44 118 L44 102 L148 82 L149 54 Z" />
      <rect x="114" y="74" width="12" height="32" rx="3" />
      <rect x="194" y="74" width="12" height="32" rx="3" />
    `,
    transporte: `
      <path d="M160 18 L173 48 L174 84 L286 98 L286 114 L174 112 L172 164 L218 178 L218 192 L160 184 L102 192 L102 178 L148 164 L146 112 L34 114 L34 98 L146 84 L147 48 Z" />
      <rect x="108" y="78" width="10" height="28" rx="3" />
      <rect x="202" y="78" width="10" height="28" rx="3" />
      <rect x="74" y="84" width="9" height="24" rx="3" opacity="0.7" />
      <rect x="237" y="84" width="9" height="24" rx="3" opacity="0.7" />
    `,
    patrulla: `
      <path d="M160 18 L171 52 L172 86 L280 100 L280 116 L172 114 L169 162 L212 178 L212 190 L160 184 L108 190 L108 178 L151 162 L148 114 L40 116 L40 100 L148 86 L149 52 Z" />
      <line x1="160" y1="184" x2="160" y2="206" stroke-width="2.2" />
      <circle cx="160" cy="64" r="10" stroke-dasharray="3 2" opacity="0.7" />
    `,
    hidro: `
      <path d="M160 20 L172 52 L174 86 L278 92 L278 112 L174 112 L169 166 L210 178 L210 190 L160 184 L110 190 L110 178 L151 166 L146 112 L42 112 L42 92 L146 86 L148 52 Z" />
      <rect x="86" y="102" width="12" height="22" rx="4" opacity="0.8" />
      <rect x="222" y="102" width="12" height="22" rx="4" opacity="0.8" />
    `,
    heli: `
      <ellipse cx="160" cy="88" rx="18" ry="38" />
      <path d="M155 124 L165 124 L163 184 L182 184 L182 192 L156 192 Z" />
      <line x1="78" y1="88" x2="242" y2="88" stroke-width="2.2" />
      <line x1="160" y1="14" x2="160" y2="162" stroke-width="2.2" />
      <circle cx="160" cy="88" r="78" stroke-dasharray="5 5" opacity="0.4" />
    `,
    uav: `
      <path d="M160 22 L167 48 L167 96 L292 104 L292 112 L167 110 L165 166 L194 188 L186 192 L160 176 L134 192 L126 188 L155 166 L153 110 L28 112 L28 104 L153 96 L153 48 Z" />
      <circle cx="160" cy="48" r="6" opacity="0.8" />
    `
  };

  function render(type, label, evaluated) {
    const stroke = evaluated ? "#c084fc" : "#38bdf8";
    const fill = evaluated ? "rgba(168, 85, 247, 0.14)" : "rgba(56, 189, 248, 0.12)";
    const path = shapes[type] || shapes.caza_reactor;
    return `
      <svg class="blueprint-svg" viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano técnico de ${label}">
        <g stroke="${stroke}" stroke-width="1.6" fill="${fill}" stroke-linejoin="round" stroke-linecap="round">
          ${path}
        </g>
        <text x="12" y="204" fill="${stroke}" opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">
          BLUEPRINT // ${String(label || "").toUpperCase().slice(0, 34)}
        </text>
      </svg>
    `;
  }

  return { render };
})();
