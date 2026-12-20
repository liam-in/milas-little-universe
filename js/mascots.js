/**
 * Mila's Little Universe — Original Inline SVG + CSS Mascots
 * Sepasang maskot pastel mungil (Starry & Lumi) yang melambangkan
 * dua cahaya yang terhubung hangat meski masih terpisah jarak & layar.
 */

export function renderMascot(variant = 'wave', caption = '') {
  const capHtml = caption ? `<span class="mascot-caption">${caption}</span>` : '';

  if (variant === 'gamer') {
    return `
      <div class="mascot-badge mascot--gamer" aria-hidden="true">
        <svg class="mascot-svg" viewBox="0 0 130 118" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Floating Pixel Heart -->
          <path class="mascot-heart" d="M98 22 C98 18 104 16 107 20 C110 16 116 18 116 22 C116 28 107 34 107 34 C107 34 98 28 98 22Z" fill="#F48FB1"/>
          <!-- Bunny Ears -->
          <ellipse cx="47" cy="24" rx="9" ry="19" transform="rotate(-10 47 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
          <ellipse cx="47" cy="25" rx="4.5" ry="11" transform="rotate(-10 47 25)" fill="#F9C6D9"/>
          <ellipse cx="77" cy="24" rx="9" ry="19" transform="rotate(10 77 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
          <ellipse cx="77" cy="25" rx="4.5" ry="11" transform="rotate(10 77 25)" fill="#F9C6D9"/>
          <!-- Head / Body -->
          <ellipse cx="62" cy="64" rx="34" ry="30" fill="#FFF8FA" stroke="#E6B8CA" stroke-width="2.2"/>
          <!-- Headset Band -->
          <path d="M29 58 C29 36 95 36 95 58" stroke="#9DC4EC" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="24" y="52" width="9" height="16" rx="4.5" fill="#B5D8F8"/>
          <rect x="91" y="52" width="9" height="16" rx="4.5" fill="#B5D8F8"/>
          <!-- Eyes (Blinking) -->
          <g class="mascot-eyes">
            <circle cx="50" cy="60" r="3.4" fill="#463357"/>
            <circle cx="74" cy="60" r="3.4" fill="#463357"/>
            <circle cx="48.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
            <circle cx="72.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
          </g>
          <!-- Blush & Smile -->
          <ellipse cx="41" cy="66" rx="5" ry="2.8" fill="#F8BBD0" opacity="0.75"/>
          <ellipse cx="83" cy="66" rx="5" ry="2.8" fill="#F8BBD0" opacity="0.75"/>
          <path d="M58 66 Q62 70 66 66" stroke="#5A426E" stroke-width="2" stroke-linecap="round"/>
          <!-- Mini Game Controller -->
          <g class="mascot-prop">
            <rect x="41" y="76" width="42" height="22" rx="11" fill="#CBE7FF" stroke="#85B3DF" stroke-width="2"/>
            <path d="M51 83 V91 M47 87 H55" stroke="#4D78A8" stroke-width="2.3" stroke-linecap="round"/>
            <circle cx="71" cy="84" r="2.2" fill="#F28EB2"/>
            <circle cx="76" cy="89" r="2.2" fill="#E8C478"/>
          </g>
        </svg>
        ${capHtml}
      </div>
    `;
  }

  if (variant === 'letter') {
    return `
      <div class="mascot-badge mascot--letter" aria-hidden="true">
        <svg class="mascot-svg" viewBox="0 0 130 116" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Sparkle -->
          <path class="mascot-star" d="M22 24 L24 30 L30 32 L24 34 L22 40 L20 34 L14 32 L20 30 Z" fill="#E8C478"/>
          <!-- Ears -->
          <ellipse cx="49" cy="24" rx="8.5" ry="18" transform="rotate(-14 49 24)" fill="#F7F1FF" stroke="#C9B7EB" stroke-width="2"/>
          <ellipse cx="79" cy="24" rx="8.5" ry="18" transform="rotate(14 79 24)" fill="#F7F1FF" stroke="#C9B7EB" stroke-width="2"/>
          <!-- Body -->
          <ellipse cx="64" cy="64" rx="33" ry="29" fill="#FAF6FF" stroke="#C9B7EB" stroke-width="2.2"/>
          <!-- Shy Eyes -->
          <g class="mascot-eyes">
            <circle cx="52" cy="60" r="3.3" fill="#463357"/>
            <circle cx="76" cy="60" r="3.3" fill="#463357"/>
            <circle cx="50.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
            <circle cx="74.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
          </g>
          <!-- Rosy Cheeks -->
          <ellipse cx="43" cy="66" rx="5.5" ry="3" fill="#F6B4CB" opacity="0.82"/>
          <ellipse cx="85" cy="66" rx="5.5" ry="3" fill="#F6B4CB" opacity="0.82"/>
          <path d="M60 66 Q64 69 68 66" stroke="#5A426E" stroke-width="2" stroke-linecap="round"/>
          <!-- Pastel Envelope -->
          <g class="mascot-prop">
            <rect x="44" y="75" width="40" height="26" rx="6" fill="#FFF8EE" stroke="#DFB878" stroke-width="2"/>
            <path d="M45 77 L64 90 L83 77" stroke="#DFB878" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="64" cy="87" r="3.6" fill="#E899B6"/>
          </g>
        </svg>
        ${capHtml}
      </div>
    `;
  }

  if (variant === 'wish') {
    return `
      <div class="mascot-badge mascot--wish" id="wish-mascot" aria-hidden="true">
        <svg class="mascot-svg" viewBox="0 0 128 114" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path class="mascot-star" d="M104 20 L106 27 L113 29 L106 31 L104 38 L102 31 L95 29 L102 27 Z" fill="#F5D37E"/>
          <!-- Ears -->
          <ellipse cx="46" cy="24" rx="8.5" ry="18" transform="rotate(-10 46 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
          <ellipse cx="76" cy="24" rx="8.5" ry="18" transform="rotate(10 76 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
          <!-- Body -->
          <ellipse cx="61" cy="64" rx="32" ry="29" fill="#FFF8FA" stroke="#E8B8CB" stroke-width="2.2"/>
          <!-- Eyes -->
          <g class="mascot-eyes">
            <circle cx="50" cy="60" r="3.3" fill="#463357"/>
            <circle cx="72" cy="60" r="3.3" fill="#463357"/>
            <circle cx="48.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
            <circle cx="70.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
          </g>
          <ellipse cx="41" cy="66" rx="5" ry="2.8" fill="#F8BBD0" opacity="0.78"/>
          <ellipse cx="81" cy="66" rx="5" ry="2.8" fill="#F8BBD0" opacity="0.78"/>
          <path d="M57 66 Q61 71 65 66" stroke="#5A426E" stroke-width="2" stroke-linecap="round"/>
          <!-- Star Wand -->
          <g class="mascot-arm">
            <path d="M90 74 L103 44" stroke="#E8C478" stroke-width="3" stroke-linecap="round"/>
            <path d="M104 35 L107 42 L114 43 L108 48 L109 55 L103 51 L97 54 L99 47 L94 42 L101 41 Z" fill="#F8D878"/>
          </g>
        </svg>
        ${capHtml}
      </div>
    `;
  }

  if (variant === 'reunion') {
    return `
      <div class="mascot-reunion" aria-hidden="true">
        <svg class="mascot-reunion-svg" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Crescent Moon & Stars -->
          <path d="M164 20 C152 24 148 38 156 48 C163 56 176 55 182 47 C173 50 163 45 161 36 C159 29 161 24 164 20Z" fill="#F5D68B"/>
          <path class="mascot-star" d="M126 28 L128 33 L133 35 L128 37 L126 42 L124 37 L119 35 L124 33 Z" fill="#F8E2A6"/>
          <path class="mascot-star" d="M202 24 L204 29 L209 31 L204 33 L202 38 L200 33 L195 31 L200 29 Z" fill="#F4C2D7"/>

          <!-- Glowing Connecting Thread of Light -->
          <path class="reunion-thread" d="M104 94 Q160 66 216 94" stroke="url(#threadGrad)" stroke-width="2.6" stroke-dasharray="5 5" stroke-linecap="round"/>
          <path class="mascot-heart" d="M154 75 C154 71 158.5 69.5 160 72.5 C161.5 69.5 166 71 166 75 C166 79.5 160 84 160 84 C160 84 154 79.5 154 75Z" fill="#F49AC1"/>

          <!-- Left Mascot (Starry - Pink/Cream) -->
          <g class="reunion-left">
            <ellipse cx="62" cy="52" rx="7.5" ry="15" transform="rotate(-10 62 52)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
            <ellipse cx="86" cy="52" rx="7.5" ry="15" transform="rotate(10 86 52)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
            <ellipse cx="74" cy="88" rx="28" ry="25" fill="#FFF8FA" stroke="#E8B8CB" stroke-width="2"/>
            <g class="mascot-eyes">
              <circle cx="65" cy="85" r="2.8" fill="#463357"/>
              <circle cx="83" cy="85" r="2.8" fill="#463357"/>
            </g>
            <ellipse cx="57" cy="90" rx="4.2" ry="2.4" fill="#F8BBD0" opacity="0.8"/>
            <ellipse cx="91" cy="90" rx="4.2" ry="2.4" fill="#F8BBD0" opacity="0.8"/>
            <path d="M70 90 Q74 94 78 90" stroke="#5A426E" stroke-width="1.8" stroke-linecap="round"/>
            <ellipse class="mascot-arm" cx="102" cy="92" rx="7" ry="4.5" transform="rotate(-22 102 92)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="1.8"/>
          </g>

          <!-- Right Mascot (Lumi - Lavender/Blue) -->
          <g class="reunion-right">
            <ellipse cx="234" cy="52" rx="7.5" ry="15" transform="rotate(-10 234 52)" fill="#F3EEFF" stroke="#C1B0EA" stroke-width="2"/>
            <ellipse cx="258" cy="52" rx="7.5" ry="15" transform="rotate(10 258 52)" fill="#F3EEFF" stroke="#C1B0EA" stroke-width="2"/>
            <ellipse cx="246" cy="88" rx="28" ry="25" fill="#F8F5FF" stroke="#C1B0EA" stroke-width="2"/>
            <g class="mascot-eyes">
              <circle cx="237" cy="85" r="2.8" fill="#463357"/>
              <circle cx="255" cy="85" r="2.8" fill="#463357"/>
            </g>
            <ellipse cx="229" cy="90" rx="4.2" ry="2.4" fill="#F5B8CE" opacity="0.8"/>
            <ellipse cx="263" cy="90" rx="4.2" ry="2.4" fill="#F5B8CE" opacity="0.8"/>
            <path d="M242 90 Q246 94 250 90" stroke="#5A426E" stroke-width="1.8" stroke-linecap="round"/>
            <ellipse class="mascot-arm" cx="218" cy="92" rx="7" ry="4.5" transform="rotate(22 218 92)" fill="#F8F5FF" stroke="#C1B0EA" stroke-width="1.8"/>
          </g>

          <defs>
            <linearGradient id="threadGrad" x1="104" y1="94" x2="216" y2="94" gradientUnits="userSpaceOnUse">
              <stop stop-color="#F6C1D5"/>
              <stop offset="0.5" stop-color="#F5D68B"/>
              <stop offset="1" stop-color="#CBE7FF"/>
            </linearGradient>
          </defs>
        </svg>
        ${capHtml}
      </div>
    `;
  }

  // Default: 'wave' (Welcome hero)
  return `
    <div class="mascot-badge mascot--wave" aria-hidden="true">
      <svg class="mascot-svg" viewBox="0 0 128 114" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path class="mascot-star" d="M20 22 L22 28 L28 30 L22 32 L20 38 L18 32 L12 30 L18 28 Z" fill="#E8C478"/>
        <!-- Ears -->
        <ellipse cx="48" cy="24" rx="8.5" ry="18" transform="rotate(-10 48 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
        <ellipse cx="48" cy="25" rx="4.2" ry="10" transform="rotate(-10 48 25)" fill="#F9C6D9"/>
        <ellipse cx="78" cy="24" rx="8.5" ry="18" transform="rotate(10 78 24)" fill="#FFF5F8" stroke="#E8B8CB" stroke-width="2"/>
        <ellipse cx="78" cy="25" rx="4.2" ry="10" transform="rotate(10 78 25)" fill="#F9C6D9"/>
        <!-- Body -->
        <ellipse cx="63" cy="64" rx="33" ry="29" fill="#FFF8FA" stroke="#E8B8CB" stroke-width="2.2"/>
        <!-- Eyes -->
        <g class="mascot-eyes">
          <circle cx="51" cy="60" r="3.4" fill="#463357"/>
          <circle cx="75" cy="60" r="3.4" fill="#463357"/>
          <circle cx="49.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
          <circle cx="73.8" cy="58.7" r="1.1" fill="#FFFFFF"/>
        </g>
        <!-- Cheeks & Smile -->
        <ellipse cx="42" cy="66" rx="5.2" ry="2.8" fill="#F8BBD0" opacity="0.8"/>
        <ellipse cx="84" cy="66" rx="5.2" ry="2.8" fill="#F8BBD0" opacity="0.8"/>
        <path d="M59 66 Q63 70 67 66" stroke="#5A426E" stroke-width="2" stroke-linecap="round"/>
        <!-- Waving Paw -->
        <ellipse class="mascot-arm" cx="99" cy="64" rx="8" ry="5.5" transform="rotate(-32 99 64)" fill="#FFF8FA" stroke="#E8B8CB" stroke-width="2"/>
      </svg>
      ${capHtml}
    </div>
  `;
}
