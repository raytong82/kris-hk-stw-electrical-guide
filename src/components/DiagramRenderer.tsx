import React from 'react';
import type { DiagramId } from '../types';

interface DiagramRendererProps {
  diagramId: DiagramId;
  caption?: string;
  resolvedLabel?: string;
}

const DIAGRAM_CAPTIONS: Record<DiagramId, string> = {
  'sld-interlock': 'Fig. 1 — Dual 11kV/380V Transformer MSB · 2-out-of-3 Castell / Electrical Interlock',
  'wetwell-ex-zones': 'Fig. 2 — IEC 60079 Wet Well & Screen Room Zone 0 / 1 / 2 Cross-Section',
  'hk-cable-colors': 'Fig. 3 — Hong Kong 380V/220V 3-Phase 4-Wire Cable Color Standard (Cap. 406E)',
  'vfd-harmonics': 'Fig. 4 — Aeration Blower VFD, 7% Detuned PFC & Active Harmonic Filter (AHF)',
  'tns-fault-loop': 'Fig. 5 — TN-S Earth Fault Loop Impedance (Zs = Ze + R1 + R2) & ADS Times',
  'ats-transfer': 'Fig. 6 — 4-Pole Open-Transition ATS: Utility Mains vs. Standby Diesel Generator',
  'submersible-pump-protection': 'Fig. 7 — IP68 Submersible Sewage Pump Thermal (PTC) & Seal Moisture Protection',
  'mcc-form4b': 'Fig. 8 — Form 4b MCC Internal Separation (Busbar / Functional Unit / Terminals)',
  'biogas-chp-sync': 'Fig. 9 — Anaerobic Digester Biogas CHP Tie-In & Loss-of-Mains Protection',
  'rcd-selectivity': 'Fig. 10 — RCD Current & Time Grading (Upstream 300 mA S-Type vs. 30 mA Socket)',
  'motor-starting-curves': 'Fig. 11 — Motor Starting Current Profiles vs. Speed (DOL / Y-Δ / Soft / VFD)',
  'scada-ups-dc': 'Fig. 12 — Essential Supplies: Online UPS (SCADA) & Independent 110V DC Bank',
  'mp-ex-barrier': 'Missing-Piece Schematic — Zone 0/1 Wet Well Level Transmitter Loop (IEC 60079-11)',
  'mp-bus-coupler': 'Missing-Piece Schematic — Dual 11kV/380V Transformer LV MSB Section Tie',
  'mp-detuned-reactor': 'Missing-Piece Schematic — 380V MSB VFD Blower & PFC Branch',
  'mp-ats-4pole': 'Missing-Piece Schematic — Mains vs. Standby Diesel Generator Changeover',
  'mp-chp-lom': 'Missing-Piece Schematic — Biogas CHP Parallel Tie-In Protection',
  'mp-pump-seal': 'Missing-Piece Schematic — IP68 Submersible Sewage Pump Internal Sensors',
  'mp-rcd-upstream': 'Missing-Piece Schematic — Graded Sub-Main Distribution Board Protection',
  'mp-hv-trip-dc': 'Missing-Piece Schematic — 11 kV VCB Protection & Tripping Supply',
};

const FONT = "'Inter', system-ui, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({
  diagramId,
  caption,
  resolvedLabel,
}) => {
  const renderMissingSlot = (
    x: number,
    y: number,
    w: number,
    h: number,
    subtitle = 'MISSING PART'
  ) => {
    const cx = x + w / 2;
    const cy = y + h / 2;
    if (resolvedLabel) {
      return (
        <g>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="6"
            fill="#E7F5EF"
            stroke="#157A54"
            strokeWidth="2.4"
          />
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10"
            fontWeight="700"
            fill="#157A54"
          >
            ✓ {resolvedLabel}
          </text>
          <text
            x={cx}
            y={cy + 11}
            textAnchor="middle"
            fontFamily={FONT}
            fontSize="8.5"
            fontWeight="600"
            fill="#0F5132"
          >
            CORRECT COMPONENT
          </text>
        </g>
      );
    }

    return (
      <g>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="6"
          fill="#FFF4E5"
          stroke="#C03235"
          strokeWidth="2.2"
          strokeDasharray="6 3"
        />
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="13"
          fontWeight="700"
          fill="#C03235"
        >
          [ ? ]
        </text>
        <text
          x={cx}
          y={cy + 13}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8"
          fontWeight="700"
          fill="#A66200"
        >
          {subtitle}
        </text>
      </g>
    );
  };

  const renderSvg = () => {
    switch (diagramId) {
      case 'sld-interlock':
        return (
          <svg viewBox="0 0 640 250" role="img" aria-label="Dual transformer 2-out-of-3 interlock SLD">
            <rect width="640" height="250" fill="#F8FAFD" rx="8" />
            {/* Transformers */}
            <g stroke="#0F1B2D" strokeWidth="2" fill="none">
              <circle cx="150" cy="48" r="16" fill="#FFFFFF" />
              <circle cx="150" cy="68" r="16" fill="#FFFFFF" />
              <circle cx="490" cy="48" r="16" fill="#FFFFFF" />
              <circle cx="490" cy="68" r="16" fill="#FFFFFF" />
              {/* Vertical lines */}
              <line x1="150" y1="12" x2="150" y2="32" stroke="#C03235" />
              <line x1="490" y1="12" x2="490" y2="32" stroke="#C03235" />
              <line x1="150" y1="84" x2="150" y2="115" stroke="#125488" />
              <line x1="490" y1="84" x2="490" y2="115" stroke="#125488" />
              <line x1="150" y1="145" x2="150" y2="180" stroke="#125488" strokeWidth="3" />
              <line x1="490" y1="145" x2="490" y2="180" stroke="#125488" strokeWidth="3" />
            </g>
            {/* Labels for Tx */}
            <text x="176" y="45" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">Tx1 (Dyn11)</text>
            <text x="176" y="60" fontFamily={MONO} fontSize="10" fill="#43546B">11kV / 380V</text>
            <text x="516" y="45" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">Tx2 (Dyn11)</text>
            <text x="516" y="60" fontFamily={MONO} fontSize="10" fill="#43546B">11kV / 380V</text>
            <text x="150" y="22" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#C03235" dx="52">11kV A</text>
            <text x="490" y="22" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#C03235" dx="52">11kV B</text>

            {/* ACB-1 and ACB-2 */}
            <rect x="120" y="115" width="60" height="30" rx="4" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="150" y="134" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">ACB-1</text>
            <rect x="460" y="115" width="60" height="30" rx="4" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="490" y="134" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">ACB-2</text>

            {/* Bus Section A & B */}
            <line x1="50" y1="180" x2="275" y2="180" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <line x1="365" y1="180" x2="590" y2="180" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <text x="50" y="168" fontFamily={FONT} fontSize="10.5" fontWeight="700" fill="#125488">LV BUS A (380V)</text>
            <text x="590" y="168" textAnchor="end" fontFamily={FONT} fontSize="10.5" fontWeight="700" fill="#125488">LV BUS B (380V)</text>

            {/* Bus-Coupler */}
            <rect x="275" y="164" width="90" height="32" rx="4" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" strokeDasharray="5 3" />
            <text x="320" y="179" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#A66200">BUS-COUPLER</text>
            <text x="320" y="191" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#A66200">N/O (KEY K)</text>

            {/* Dashed Interlock Links */}
            <path d="M 180 130 L 320 130 L 320 164" stroke="#C03235" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <path d="M 460 130 L 320 130" stroke="#C03235" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <rect x="235" y="96" width="170" height="22" rx="11" fill="#FBEAEA" stroke="#C03235" strokeWidth="1" />
            <text x="320" y="111" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">2-OF-3 CASTELL INTERLOCK</text>

            {/* Downward feeders */}
            <g stroke="#43546B" strokeWidth="2">
              <line x1="100" y1="180" x2="100" y2="218" />
              <line x1="210" y1="180" x2="210" y2="218" />
              <line x1="430" y1="180" x2="430" y2="218" />
              <line x1="540" y1="180" x2="540" y2="218" />
            </g>
            <text x="100" y="233" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">MCC A / Pumps</text>
            <text x="210" y="233" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">ATS Essential</text>
            <text x="430" y="233" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">MCC B / Blowers</text>
            <text x="540" y="233" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">PFC / AHF</text>
          </svg>
        );

      case 'wetwell-ex-zones':
        return (
          <svg viewBox="0 0 640 265" role="img" aria-label="Wet well IEC 60079 Zone 0 1 2 cross section">
            <rect width="640" height="265" fill="#F8FAFD" rx="8" />
            {/* Ground line */}
            <line x1="20" y1="88" x2="620" y2="88" stroke="#43546B" strokeWidth="2" />
            <text x="24" y="103" fontFamily={MONO} fontSize="9.5" fill="#43546B">GROUND LEVEL</text>

            {/* Zone 2 perimeter around hatch */}
            <rect x="85" y="42" width="230" height="46" rx="6" fill="#FEF7D6" stroke="#C49B00" strokeWidth="1.5" strokeDasharray="5 3" />
            <text x="200" y="60" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#8C6D00">ZONE 2 (1.5–3 m)</text>
            <text x="200" y="74" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#8C6D00">Ex n / Ex ec (brief hazard)</text>

            {/* Wet well concrete shaft */}
            <rect x="115" y="88" width="170" height="156" fill="#FDE7C8" stroke="#43546B" strokeWidth="4" />
            {/* Zone 1 vapor space */}
            <text x="200" y="122" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill="#B45309">ZONE 1</text>
            <text x="200" y="137" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#92400E">CH₄ + H₂S · Ex d IIB T3</text>

            {/* Sewage liquid + Zone 0 headspace */}
            <rect x="119" y="168" width="162" height="26" fill="#FBEAEA" />
            <text x="200" y="185" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">ZONE 0 (Surface/Pocket)</text>
            <rect x="119" y="194" width="162" height="46" fill="#BBD5EA" />
            <text x="224" y="213" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fontWeight="600" fill="#125488">Raw Sewage</text>
            <text x="224" y="227" textAnchor="middle" fontFamily={FONT} fontSize="9" fontWeight="600" fill="#125488">(IP68 Submersible)</text>

            {/* Submersible pump & sensor */}
            <rect x="131" y="200" width="38" height="32" rx="4" fill="#125488" stroke="#0F1B2D" strokeWidth="1.5" />
            <text x="150" y="220" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#FFF">PUMP</text>
            {/* Level sensor */}
            <rect x="234" y="102" width="32" height="16" rx="3" fill="#1D63B8" stroke="#0F1B2D" strokeWidth="1" />
            <text x="250" y="113" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#FFF">LT</text>

            {/* Blue Ex ia cable to safe area */}
            <path d="M 266 110 L 385 110 L 385 148 L 430 148" stroke="#1D63B8" strokeWidth="2.5" fill="none" />
            <rect x="330" y="90" width="60" height="16" rx="3" fill="#E6F0F8" stroke="#1D63B8" strokeWidth="1" />
            <text x="360" y="101" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="#1D63B8">Ex ia Blue</text>

            {/* Gas-tight MCT transit wall seal */}
            <rect x="377" y="128" width="16" height="34" fill="#0F1B2D" />
            <text x="385" y="176" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#0F1B2D">MCT Seal</text>

            {/* Safe area MCC room */}
            <rect x="408" y="96" width="205" height="145" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="510" y="116" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">SAFE AREA (MCC ROOM)</text>
            {/* Ex ia Barrier box */}
            <rect x="430" y="132" width="84" height="40" rx="4" fill="#FFFFFF" stroke="#125488" strokeWidth="2" />
            <text x="472" y="149" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#125488">Ex ia</text>
            <text x="472" y="162" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#43546B">Barrier / Isolator</text>
            {/* PLC box */}
            <line x1="514" y1="152" x2="536" y2="152" stroke="#0F1B2D" strokeWidth="2" />
            <rect x="536" y="132" width="60" height="40" rx="4" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.5" />
            <text x="566" y="156" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">PLC</text>
            <text x="510" y="200" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">Standard IP54/55 switchgear</text>
            <text x="510" y="214" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">+ H₂S carbon-filtered HVAC</text>
            {/* Earth symbol under barrier */}
            <line x1="472" y1="172" x2="472" y2="184" stroke="#2D964B" strokeWidth="2" />
            <line x1="462" y1="184" x2="482" y2="184" stroke="#2D964B" strokeWidth="2" />
            <line x1="466" y1="188" x2="478" y2="188" stroke="#2D964B" strokeWidth="1.5" />
          </svg>
        );

      case 'hk-cable-colors':
        return (
          <svg viewBox="0 0 640 210" role="img" aria-label="Hong Kong 3-phase cable color standard">
            <rect width="640" height="210" fill="#F8FAFD" rx="8" />
            <text x="320" y="28" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill="#0F1B2D">
              HK 380V / 220V 3-PHASE 4-WIRE + CPC (EMSD CoP CODE 13A)
            </text>
            {[
              { x: 40, name: 'L1', color: '#7A4B2A', text: 'BROWN', sub: '220V to N' },
              { x: 155, name: 'L2', color: '#1F242B', text: 'BLACK', sub: '220V to N' },
              { x: 270, name: 'L3', color: '#707A87', text: 'GREY', sub: '220V to N' },
              { x: 385, name: 'N', color: '#1D63B8', text: 'BLUE', sub: 'Neutral' },
            ].map((c) => (
              <g key={c.name}>
                <rect x={c.x} y="54" width="96" height="90" rx="8" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="1.5" />
                <circle cx={c.x + 48} cy="92" r="24" fill={c.color} />
                <circle cx={c.x + 48} cy="92" r="10" fill="#D99B66" />
                <text x={c.x + 48} y="132" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill="#0F1B2D">
                  {c.name}: {c.text}
                </text>
                <text x={c.x + 48} y="160" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">
                  {c.sub}
                </text>
              </g>
            ))}
            {/* PE Green/Yellow */}
            <g>
              <defs>
                <pattern id="peStripe" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                  <rect width="6" height="12" fill="#2D964B" />
                  <rect x="6" width="6" height="12" fill="#E4C81A" />
                </pattern>
              </defs>
              <rect x="500" y="54" width="100" height="90" rx="8" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="1.5" />
              <circle cx="550" cy="92" r="24" fill="url(#peStripe)" stroke="#2D964B" strokeWidth="1" />
              <circle cx="550" cy="92" r="10" fill="#D99B66" />
              <text x="550" y="132" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">
                PE: GRN/YEL
              </text>
              <text x="550" y="160" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">
                Protective Earth
              </text>
            </g>
            <rect x="40" y="176" width="560" height="22" rx="4" fill="#EDF1F7" />
            <text x="320" y="191" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#43546B">
              Line-to-Line Voltage: 380V (L1–L2, L2–L3, L3–L1) · Caution label required at legacy Red/Yellow/Blue interfaces
            </text>
          </svg>
        );

      case 'vfd-harmonics':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="VFD blower with detuned PFC and Active Harmonic Filter">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* 380V Busbar */}
            <line x1="40" y1="45" x2="600" y2="45" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <text x="598" y="30" textAnchor="end" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">380V MSB BUSBAR (50 Hz)</text>
            {/* Sensing CT */}
            <circle cx="115" cy="45" r="10" fill="none" stroke="#C03235" strokeWidth="2.5" />
            <text x="115" y="25" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#C03235">CT (Upstream)</text>

            {/* Branch 1: AHF */}
            <line x1="175" y1="45" x2="175" y2="92" stroke="#157A54" strokeWidth="2.5" />
            <rect x="110" y="92" width="130" height="62" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="175" y="114" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">AHF</text>
            <text x="175" y="130" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">Active Harmonic Filter</text>
            <text x="175" y="143" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#0F5132">Cancels 5th/7th/11th</text>
            {/* Feedback line from CT to AHF */}
            <path d="M 115 55 L 115 74 L 145 74 L 145 92" stroke="#C03235" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />

            {/* Branch 2: Detuned PFC */}
            <line x1="335" y1="45" x2="335" y2="92" stroke="#A66200" strokeWidth="2.5" />
            <rect x="268" y="92" width="134" height="62" rx="6" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" />
            <text x="335" y="112" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#A66200">7% DETUNED PFC</text>
            <text x="335" y="128" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#784600">Reactor fr ≈ 189 Hz</text>
            <text x="335" y="142" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#784600">Blocks 250 Hz resonance</text>

            {/* Branch 3: VFD + Blower */}
            <line x1="510" y1="45" x2="510" y2="85" stroke="#0F1B2D" strokeWidth="2.5" />
            <rect x="442" y="85" width="136" height="54" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="2" />
            <text x="510" y="106" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">VFD + DC Choke</text>
            <text x="510" y="122" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">6-pulse rectifier (PID)</text>
            <line x1="510" y1="139" x2="510" y2="168" stroke="#0F1B2D" strokeWidth="2.5" />
            <circle cx="510" cy="188" r="22" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="510" y="192" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">M</text>
            <text x="510" y="222" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">Aeration Blower (DO Control)</text>

            {/* Harmonic spectrum pill */}
            <rect x="60" y="176" width="350" height="40" rx="6" fill="#EDF1F7" stroke="#D8E0EB" strokeWidth="1" />
            <text x="235" y="193" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#0F1B2D">
              CLP / HKE Targets: PF ≥ 0.85 lag · Low THD / TDD
            </text>
            <text x="235" y="207" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
              Untuned capacitors + 5th harmonic (250 Hz) = resonance risk!
            </text>
          </svg>
        );

      case 'tns-fault-loop':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="TN-S earth fault loop impedance diagram">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Transformer */}
            <rect x="35" y="65" width="90" height="90" rx="6" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="80" y="102" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">Tx Dyn11</text>
            <text x="80" y="118" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#43546B">U₀ = 220V</text>
            <text x="80" y="132" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#157A54">N-E Bond</text>

            {/* Phase conductor R1 */}
            <path d="M 125 84 L 250 84" stroke="#7A4B2A" strokeWidth="3" fill="none" />
            <rect x="250" y="69" width="60" height="30" rx="4" fill="#FFFFFF" stroke="#C03235" strokeWidth="2" />
            <text x="280" y="88" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">MCB/ACB</text>
            <path d="M 310 84 L 495 84 L 495 104" stroke="#7A4B2A" strokeWidth="3" fill="none" />
            <text x="400" y="75" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#7A4B2A">Phase L1 (R₁ = 0.30 Ω)</text>

            {/* Motor / Load with Fault */}
            <rect x="448" y="104" width="110" height="62" rx="6" fill="#FBEAEA" stroke="#C03235" strokeWidth="2" />
            <text x="503" y="128" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#C03235">EARTH FAULT</text>
            <text x="503" y="144" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#7D2527">Exposed Metal Frame</text>

            {/* CPC / PE return path R2 */}
            <path d="M 495 166 L 495 186 L 235 186" stroke="#2D964B" strokeWidth="3" fill="none" />
            <text x="370" y="204" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#2D964B">CPC / PE Return (R₂ = 0.45 Ω)</text>

            {/* Ze external */}
            <path d="M 235 186 L 80 186 L 80 155" stroke="#157A54" strokeWidth="3" strokeDasharray="6 3" fill="none" />
            <text x="155" y="204" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#157A54">External (Zₑ = 0.25 Ω)</text>

            {/* Earth symbol */}
            <line x1="80" y1="186" x2="80" y2="205" stroke="#2D964B" strokeWidth="2" />
            <line x1="68" y1="205" x2="92" y2="205" stroke="#2D964B" strokeWidth="2" />
            <line x1="73" y1="210" x2="87" y2="210" stroke="#2D964B" strokeWidth="1.5" />

            {/* Formula Badge */}
            <rect x="190" y="118" width="215" height="44" rx="6" fill="#E6F0F8" stroke="#125488" strokeWidth="1.5" />
            <text x="297" y="137" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="#125488">
              Zs = Ze + R₁ + R₂
            </text>
            <text x="297" y="152" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
              ADS: ≤ 0.4 s (≤32A) · ≤ 5 s (&gt;32A)
            </text>

            {/* Current flow arrow */}
            <text x="280" y="42" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#C03235">
              Fault Current I_f = U₀ / Zs → Trips breaker before shock
            </text>
          </svg>
        );

      case 'ats-transfer':
        return (
          <svg viewBox="0 0 640 230" role="img" aria-label="4-pole open-transition ATS schematic">
            <rect width="640" height="230" fill="#F8FAFD" rx="8" />
            {/* Mains source */}
            <rect x="35" y="34" width="165" height="58" rx="6" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="117" y="59" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">UTILITY MAINS</text>
            <text x="117" y="75" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">L1 · L2 · L3 · N (380/220V)</text>

            {/* Standby Gen source */}
            <rect x="35" y="138" width="165" height="58" rx="6" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" />
            <text x="117" y="163" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#A66200">STANDBY GENSET</text>
            <text x="117" y="179" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#784600">L1 · L2 · L3 · N (Auto ≤15s)</text>
            {/* Gen N-E bond */}
            <line x1="117" y1="196" x2="117" y2="210" stroke="#2D964B" strokeWidth="2" />
            <line x1="106" y1="210" x2="128" y2="210" stroke="#2D964B" strokeWidth="2" />
            <text x="165" y="213" fontFamily={MONO} fontSize="9" fill="#2D964B">Gen N-E bond</text>

            {/* Lines into ATS */}
            <line x1="200" y1="63" x2="275" y2="63" stroke="#125488" strokeWidth="3" />
            <line x1="200" y1="167" x2="275" y2="167" stroke="#A66200" strokeWidth="3" />
            <text x="237" y="55" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#125488">4-Pole</text>
            <text x="237" y="159" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#A66200">4-Pole</text>

            {/* ATS Box */}
            <rect x="275" y="34" width="170" height="162" rx="8" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2.5" />
            <text x="360" y="55" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">4-POLE ATS</text>
            <text x="360" y="70" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#C03235" fontWeight="600">Open Transition (BBM)</text>
            {/* Contacts */}
            <circle cx="305" cy="95" r="5" fill="#125488" />
            <line x1="305" y1="95" x2="365" y2="112" stroke="#157A54" strokeWidth="3" />
            <circle cx="305" cy="145" r="5" fill="#A66200" />
            <circle cx="405" cy="115" r="5" fill="#0F1B2D" />
            <line x1="365" y1="115" x2="405" y2="115" stroke="#0F1B2D" strokeWidth="2" />
            {/* Interlock badge */}
            <rect x="292" y="158" width="136" height="24" rx="4" fill="#FBEAEA" stroke="#C03235" strokeWidth="1" />
            <text x="360" y="174" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#C03235">MECH + ELEC INTERLOCK</text>

            {/* Output to Essential Bus */}
            <line x1="445" y1="115" x2="485" y2="115" stroke="#157A54" strokeWidth="3.5" />
            <rect x="485" y="70" width="125" height="90" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="547" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#157A54">ESSENTIAL BUS</text>
            <text x="547" y="114" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• Duty Sewage Pump</text>
            <text x="547" y="129" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• SCADA UPS / UV</text>
            <text x="547" y="144" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• Ex Extract Fans</text>
          </svg>
        );

      case 'submersible-pump-protection':
        return (
          <svg viewBox="0 0 640 245" role="img" aria-label="IP68 submersible sewage pump internal protection diagram">
            <rect width="640" height="245" fill="#F8FAFD" rx="8" />
            {/* Pump housing outline */}
            <rect x="110" y="34" width="175" height="175" rx="14" fill="#E6F0F8" stroke="#125488" strokeWidth="2.5" />
            <text x="197" y="54" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">IP68 PUMP BODY</text>

            {/* Stator chamber */}
            <rect x="128" y="66" width="139" height="60" rx="6" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.5" />
            <text x="197" y="88" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">Stator Windings</text>
            <rect x="148" y="96" width="98" height="20" rx="4" fill="#FDF3E2" stroke="#A66200" strokeWidth="1.5" />
            <text x="197" y="110" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#A66200">PTC / Thermal</text>

            {/* Oil / Seal chamber */}
            <rect x="128" y="136" width="139" height="44" rx="6" fill="#FEF7D6" stroke="#A66200" strokeWidth="1.5" />
            <text x="197" y="153" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fontWeight="600" fill="#784600">Oil Seal Chamber</text>
            <rect x="144" y="158" width="108" height="16" rx="3" fill="#FBEAEA" stroke="#C03235" strokeWidth="1.5" />
            <text x="197" y="169" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="#C03235">Moisture Probe</text>

            {/* Lower mechanical seal + impeller */}
            <rect x="128" y="186" width="139" height="14" rx="3" fill="#43546B" />
            <text x="197" y="196" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#FFF">Lower Mech. Seal / Sewage</text>

            {/* Signal lines to MCC */}
            <path d="M 246 106 L 355 106" stroke="#A66200" strokeWidth="2.5" markerEnd="none" />
            <path d="M 252 166 L 355 166" stroke="#C03235" strokeWidth="2.5" />
            <path d="M 197 34 L 197 18 L 465 18 L 465 44" stroke="#125488" strokeWidth="2.5" fill="none" />
            <text x="330" y="14" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#125488">Power Cable (Overload / Phase Loss)</text>

            {/* MCC Protection Panel */}
            <rect x="355" y="44" width="235" height="165" rx="8" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="472" y="66" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">MCC PROTECTION RELAY</text>
            <rect x="375" y="84" width="195" height="40" rx="5" fill="#FDF3E2" stroke="#A66200" strokeWidth="1.5" />
            <text x="472" y="102" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#A66200">THERMAL TRIP (PTC)</text>
            <text x="472" y="116" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#784600">Protects dry-run / jam overheat</text>
            <rect x="375" y="140" width="195" height="48" rx="5" fill="#FBEAEA" stroke="#C03235" strokeWidth="1.5" />
            <text x="472" y="159" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#C03235">SEAL LEAKAGE RELAY</text>
            <text x="472" y="173" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#7D2527">Alarms/trips BEFORE water</text>
            <text x="472" y="183" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#7D2527">reaches stator windings</text>
          </svg>
        );

      case 'mcc-form4b':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Form 4b MCC internal separation schematic">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Main cabinet frame */}
            <rect x="45" y="34" width="550" height="172" rx="8" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2.5" />
            <text x="320" y="24" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="#0F1B2D">
              IEC 61439-2 FORM 4b INTERNAL SEPARATION (DSD / ArchSD EE GS)
            </text>

            {/* Zone 1: Top Busbar Chamber */}
            <rect x="57" y="46" width="526" height="42" rx="4" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <line x1="78" y1="60" x2="562" y2="60" stroke="#7A4B2A" strokeWidth="3.5" />
            <line x1="78" y1="68" x2="562" y2="68" stroke="#1F242B" strokeWidth="3.5" />
            <line x1="78" y1="76" x2="562" y2="76" stroke="#707A87" strokeWidth="3.5" />
            <text x="320" y="55" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#125488">SEPARATED MAIN BUSBAR COMPARTMENT (L1/L2/L3)</text>

            {/* Functional Units (separated from each other) */}
            {[
              { x: 57, title: 'UNIT 1: PUMP 1', sub: 'VFD / Starter' },
              { x: 236, title: 'UNIT 2: PUMP 2', sub: 'Soft Starter' },
              { x: 415, title: 'UNIT 3: BLOWER', sub: 'VFD + Relay' },
            ].map((u) => (
              <g key={u.title}>
                {/* Functional unit */}
                <rect x={u.x} y="98" width="168" height="52" rx="4" fill="#EDF1F7" stroke="#0F1B2D" strokeWidth="1.8" />
                <text x={u.x + 84} y="120" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">{u.title}</text>
                <text x={u.x + 84} y="136" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">{u.sub}</text>
                {/* Individual Terminal Compartment (Key Form 4b feature!) */}
                <rect x={u.x} y="156" width="168" height="38" rx="4" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
                <text x={u.x + 84} y="173" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#157A54">INDIVIDUAL TERMINALS</text>
                <text x={u.x + 84} y="186" textAnchor="middle" fontFamily={FONT} fontSize="8.5" fill="#0F5132">Shrouded compartment (4b)</text>
              </g>
            ))}

            <text x="320" y="222" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">
              Allows safe termination &amp; maintenance on Pump 2 cable gland while Pump 1 &amp; Blower stay live
            </text>
          </svg>
        );

      case 'biogas-chp-sync':
        return (
          <svg viewBox="0 0 640 230" role="img" aria-label="Biogas CHP parallel tie-in and Loss of Mains protection">
            <rect width="640" height="230" fill="#F8FAFD" rx="8" />
            {/* Digester + Biogas */}
            <rect x="28" y="80" width="110" height="90" rx="8" fill="#FEF7D6" stroke="#A66200" strokeWidth="2" />
            <text x="83" y="106" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#A66200">DIGESTER</text>
            <text x="83" y="122" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#784600">CH₄ ~65%</text>
            <text x="83" y="136" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#784600">H₂S Scrubber</text>
            <text x="83" y="156" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#C03235">Zone 0/1</text>

            {/* Gas pipe */}
            <line x1="138" y1="125" x2="178" y2="125" stroke="#A66200" strokeWidth="4" />
            <polygon points="178,119 188,125 178,131" fill="#A66200" />

            {/* CHP Gen */}
            <rect x="188" y="75" width="115" height="100" rx="8" fill="#FFFFFF" stroke="#157A54" strokeWidth="2" />
            <circle cx="245" cy="115" r="22" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="245" y="119" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">G</text>
            <text x="245" y="152" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">Biogas CHP</text>
            <text x="245" y="165" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#43546B">Elec + Heat</text>

            {/* Tie CB */}
            <line x1="303" y1="125" x2="365" y2="125" stroke="#157A54" strokeWidth="3" />
            <rect x="365" y="102" width="76" height="46" rx="5" fill="#FBEAEA" stroke="#C03235" strokeWidth="2" />
            <text x="403" y="122" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">TIE CB</text>
            <text x="403" y="136" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#7D2527">SYNC (25)</text>

            {/* Protection Relay Box above TIE CB */}
            <line x1="403" y1="80" x2="403" y2="102" stroke="#C03235" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="315" y="24" width="176" height="56" rx="6" fill="#FFFFFF" stroke="#C03235" strokeWidth="1.8" />
            <text x="403" y="42" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#C03235">ANTI-ISLANDING (LoM)</text>
            <text x="403" y="56" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#0F1B2D">RoCoF (81R) · Vector Shift (78)</text>
            <text x="403" y="70" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#43546B">Reverse Power Relay (32)</text>

            {/* Utility Bus */}
            <line x1="441" y1="125" x2="500" y2="125" stroke="#125488" strokeWidth="3" />
            <rect x="500" y="65" width="110" height="120" rx="6" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="555" y="96" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">380V / 11kV</text>
            <text x="555" y="114" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#0F1B2D">STW BUS B</text>
            <text x="555" y="138" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#43546B">CLP / HKE</text>
            <text x="555" y="152" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#43546B">Utility Grid</text>
            <text x="320" y="208" textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#43546B">
              If utility fails, 81R / 78 trips TIE CB immediately to prevent back-feeding live grid faults
            </text>
          </svg>
        );

      case 'rcd-selectivity':
        return (
          <svg viewBox="0 0 640 230" role="img" aria-label="RCD current and time selectivity grading">
            <rect width="640" height="230" fill="#F8FAFD" rx="8" />
            {/* Upstream feeder */}
            <line x1="320" y1="18" x2="320" y2="42" stroke="#125488" strokeWidth="3" />
            <rect x="200" y="42" width="240" height="52" rx="6" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" />
            <text x="320" y="64" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#A66200">
              UPSTREAM: 300 mA Type S
            </text>
            <text x="320" y="80" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#784600">
              Time-delayed (Selective) · ≥ 3× downstream IΔn
            </text>

            {/* Branch bar */}
            <line x1="320" y1="94" x2="320" y2="116" stroke="#125488" strokeWidth="3" />
            <line x1="120" y1="116" x2="520" y2="116" stroke="#125488" strokeWidth="4" />

            {/* Downstream circuits */}
            <line x1="120" y1="116" x2="120" y2="142" stroke="#157A54" strokeWidth="2.5" />
            <rect x="42" y="142" width="156" height="58" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="120" y="164" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#157A54">Socket 1: 30 mA</text>
            <text x="120" y="179" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#0F5132">Instantaneous (≤40 ms @ 5×)</text>
            <text x="120" y="192" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#C03235">45 mA fault → Trips ONLY here</text>

            <line x1="320" y1="116" x2="320" y2="142" stroke="#125488" strokeWidth="2.5" />
            <rect x="242" y="142" width="156" height="58" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="1.8" />
            <text x="320" y="164" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">Lighting DB</text>
            <text x="320" y="180" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#157A54">Stays ON ✓</text>

            <line x1="520" y1="116" x2="520" y2="142" stroke="#125488" strokeWidth="2.5" />
            <rect x="442" y="142" width="156" height="58" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="1.8" />
            <text x="520" y="164" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">UV / Telemetry</text>
            <text x="520" y="180" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#157A54">Stays ON ✓</text>
          </svg>
        );

      case 'motor-starting-curves':
        return (
          <svg viewBox="0 0 640 245" role="img" aria-label="Motor starting current vs speed curves">
            <rect width="640" height="245" fill="#F8FAFD" rx="8" />
            {/* Axes */}
            <line x1="70" y1="28" x2="70" y2="195" stroke="#0F1B2D" strokeWidth="2" />
            <line x1="70" y1="195" x2="540" y2="195" stroke="#0F1B2D" strokeWidth="2" />
            {/* Y labels */}
            <text x="22" y="114" textAnchor="middle" transform="rotate(-90 22 114)" fontFamily={FONT} fontSize="10.5" fontWeight="600" fill="#0F1B2D">
              Current (× FLA)
            </text>
            {[
              { y: 174, lbl: '1×' },
              { y: 132, lbl: '3×' },
              { y: 90, lbl: '5×' },
              { y: 48, lbl: '7×' },
            ].map((t) => (
              <g key={t.lbl}>
                <line x1="70" y1={t.y} x2="540" y2={t.y} stroke="#D8E0EB" strokeWidth="1" strokeDasharray="3 3" />
                <text x="60" y={t.y + 4} textAnchor="end" fontFamily={MONO} fontSize="9.5" fill="#43546B">{t.lbl}</text>
              </g>
            ))}
            <text x="305" y="218" textAnchor="middle" fontFamily={FONT} fontSize="10.5" fontWeight="600" fill="#0F1B2D">
              Motor Speed (0 → 100% Rated)
            </text>
            <text x="70" y="209" fontFamily={MONO} fontSize="9" fill="#43546B">0%</text>
            <text x="445" y="209" fontFamily={MONO} fontSize="9" fill="#43546B">80%</text>
            <text x="520" y="209" fontFamily={MONO} fontSize="9" fill="#43546B">100%</text>

            {/* Curve A: DOL (6.5-8x) */}
            <path d="M 70 42 C 260 44, 420 55, 480 120 L 520 174" stroke="#C03235" strokeWidth="2.8" fill="none" />
            {/* Curve B: Star-Delta (~2.8x + changeover spike) */}
            <path d="M 70 142 L 420 146 L 435 102 L 465 135 L 520 174" stroke="#A66200" strokeWidth="2.5" fill="none" />
            {/* Curve C: Soft Starter (~3.2x flat limit) */}
            <path d="M 70 126 L 445 126 L 520 174" stroke="#1D63B8" strokeWidth="2.5" strokeDasharray="6 3" fill="none" />
            {/* Curve D: VFD (~1.2-1.4x smooth) */}
            <path d="M 70 164 C 240 162, 420 165, 520 174" stroke="#157A54" strokeWidth="3" fill="none" />

            {/* Legend */}
            <g transform="translate(360,34)">
              <rect x="0" y="0" width="256" height="82" rx="6" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="1" />
              <line x1="12" y1="18" x2="36" y2="18" stroke="#C03235" strokeWidth="2.8" />
              <text x="44" y="21" fontFamily={MONO} fontSize="9.5" fill="#0F1B2D">A: DOL (6–8× FLA)</text>
              <line x1="12" y1="36" x2="36" y2="36" stroke="#A66200" strokeWidth="2.5" />
              <text x="44" y="39" fontFamily={MONO} fontSize="9.5" fill="#0F1B2D">B: Star-Delta (~2–3× + spike)</text>
              <line x1="12" y1="54" x2="36" y2="54" stroke="#1D63B8" strokeWidth="2.5" strokeDasharray="6 3" />
              <text x="44" y="57" fontFamily={MONO} fontSize="9.5" fill="#0F1B2D">C: Soft Starter (~3× limit)</text>
              <line x1="12" y1="72" x2="36" y2="72" stroke="#157A54" strokeWidth="3" />
              <text x="44" y="75" fontFamily={MONO} fontSize="9.5" fill="#0F1B2D">D: VFD (~1.0–1.5× FLA)</text>
            </g>
          </svg>
        );

      case 'scada-ups-dc':
        return (
          <svg viewBox="0 0 640 230" role="img" aria-label="Online double-conversion UPS and independent 110V DC tripping bank">
            <rect width="640" height="230" fill="#F8FAFD" rx="8" />
            {/* Top rail: Online UPS path */}
            <text x="35" y="28" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">1) SCADA / PLC / GAS DETECTION (220V AC ZERO-BREAK)</text>
            {/* Bypass line above UPS */}
            <path d="M 100 58 L 100 42 L 425 42 L 425 82" stroke="#A66200" strokeWidth="2" strokeDasharray="5 3" fill="none" />
            <rect x="195" y="33" width="142" height="18" rx="9" fill="#FDF3E2" stroke="#A66200" strokeWidth="1" />
            <text x="266" y="45" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="#A66200">MANUAL BYPASS (MBB)</text>

            {/* Mains -> UPS -> SCADA */}
            <rect x="35" y="64" width="84" height="44" rx="5" fill="#E6F0F8" stroke="#125488" strokeWidth="1.8" />
            <text x="77" y="90" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">ESS. AC</text>
            <line x1="119" y1="86" x2="155" y2="86" stroke="#125488" strokeWidth="2.5" />
            <rect x="155" y="60" width="210" height="52" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="2" />
            <text x="260" y="82" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">ONLINE DOUBLE-CONVERSION</text>
            <text x="260" y="98" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">AC → DC (Batt) → AC · 30–60 min</text>
            <line x1="365" y1="86" x2="465" y2="86" stroke="#157A54" strokeWidth="2.5" />
            <rect x="465" y="60" width="140" height="52" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="535" y="83" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#157A54">PLC / SCADA / HMI</text>
            <text x="535" y="98" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#0F5132">Gas Detection &amp; RTU</text>

            {/* Bottom rail: Independent 110V DC */}
            <line x1="35" y1="132" x2="605" y2="132" stroke="#D8E0EB" strokeWidth="1" />
            <text x="35" y="155" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#C03235">2) INDEPENDENT 110V DC TRIPPING BANK (HV / LV SWITCHGEAR)</text>
            <rect x="35" y="168" width="145" height="44" rx="5" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.8" />
            <text x="107" y="194" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">DC CHARGER</text>
            <line x1="180" y1="190" x2="225" y2="190" stroke="#C03235" strokeWidth="2.5" />
            <rect x="225" y="168" width="145" height="44" rx="5" fill="#FBEAEA" stroke="#C03235" strokeWidth="2" />
            <text x="297" y="188" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">110V DC BATTERY</text>
            <text x="297" y="201" textAnchor="middle" fontFamily={FONT} fontSize="8.5" fill="#7D2527">Floating + EF monitor</text>
            <line x1="370" y1="190" x2="465" y2="190" stroke="#C03235" strokeWidth="2.5" />
            <rect x="465" y="168" width="140" height="44" rx="5" fill="#FBEAEA" stroke="#C03235" strokeWidth="2" />
            <text x="535" y="188" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#C03235">VCB / ACB COILS</text>
            <text x="535" y="201" textAnchor="middle" fontFamily={FONT} fontSize="8.5" fill="#7D2527">Protection Relays</text>
          </svg>
        );

      case 'mp-ex-barrier':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Wet well Ex ia barrier">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Hazardous zone left */}
            <rect x="26" y="28" width="215" height="176" rx="8" fill="#FDE7C8" stroke="#D97706" strokeWidth="2" />
            <text x="133" y="50" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#B45309">ZONE 0 / 1 WET WELL</text>
            <text x="133" y="65" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#92400E">CH₄ + H₂S Explosive Atmosphere</text>
            <rect x="58" y="96" width="150" height="58" rx="6" fill="#FFFFFF" stroke="#1D63B8" strokeWidth="2" />
            <text x="133" y="121" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#1D63B8">LEVEL TX (LT-101)</text>
            <text x="133" y="138" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">4–20 mA Sensor (Ex ia)</text>

            {/* Gas-tight wall seal */}
            <rect x="256" y="28" width="22" height="176" rx="3" fill="#0F1B2D" />
            <text x="267" y="220" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#0F1B2D">MCT SEAL</text>

            {/* Safe area right */}
            <rect x="294" y="28" width="320" height="176" rx="8" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="454" y="50" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">SAFE AREA (MCC / CONTROL ROOM)</text>
            <text x="454" y="65" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">Standard Non-Hazardous Equipment</text>

            {/* Wiring through missing slot to PLC */}
            <line x1="208" y1="125" x2="314" y2="125" stroke="#1D63B8" strokeWidth="3" />
            <text x="234" y="114" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill="#1D63B8">Blue</text>
            {renderMissingSlot(314, 96, 152, 58, 'SAFE-AREA DEVICE')}
            <line x1="466" y1="125" x2="496" y2="125" stroke="#0F1B2D" strokeWidth="2.5" />
            <rect x="496" y="96" width="96" height="58" rx="6" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="544" y="121" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">PLC AI</text>
            <text x="544" y="138" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#43546B">4–20 mA Card</text>

            <text x="454" y="177" textAnchor="middle" fontFamily={FONT} fontSize="8.8" fill="#0F5132">
              Clamps V &amp; I entering Zone 0/1 even
            </text>
            <text x="454" y="190" textAnchor="middle" fontFamily={FONT} fontSize="8.8" fill="#0F5132">
              under 2 simultaneous faults (IEC 60079-11)
            </text>
          </svg>
        );

      case 'mp-bus-coupler':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Dual transformer bus-coupler">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Tx1 & Tx2 */}
            <circle cx="135" cy="40" r="14" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <circle cx="135" cy="58" r="14" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="160" y="47" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">Tx1 (11kV/380V)</text>

            <circle cx="505" cy="40" r="14" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <circle cx="505" cy="58" r="14" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="480" y="47" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">Tx2 (11kV/380V)</text>

            {/* Verticals + ACBs */}
            <line x1="135" y1="72" x2="135" y2="96" stroke="#125488" strokeWidth="3" />
            <rect x="92" y="96" width="86" height="28" rx="4" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="135" y="114" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#157A54">ACB-1 CLOSED</text>
            <line x1="135" y1="124" x2="135" y2="162" stroke="#125488" strokeWidth="3" />

            <line x1="505" y1="72" x2="505" y2="96" stroke="#125488" strokeWidth="3" />
            <rect x="462" y="96" width="86" height="28" rx="4" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="505" y="114" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#157A54">ACB-2 CLOSED</text>
            <line x1="505" y1="124" x2="505" y2="162" stroke="#125488" strokeWidth="3" />

            {/* LV Bus A & Bus B */}
            <line x1="42" y1="162" x2="240" y2="162" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <line x1="400" y1="162" x2="598" y2="162" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <text x="135" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">LV BUS A (50 kA)</text>
            <text x="505" y="182" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">LV BUS B (50 kA)</text>

            {/* Missing bus-coupler slot */}
            {renderMissingSlot(240, 136, 160, 52, 'TIE BETWEEN A & B')}

            {/* Interlock hint lines */}
            <path d="M 178 110 L 320 110 L 320 136" stroke="#C03235" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
            <path d="M 462 110 L 320 110" stroke="#C03235" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />

            {/* Feeders */}
            <text x="135" y="210" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">MCC A · Essential ATS</text>
            <text x="505" y="210" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">MCC B · Blowers · PFC</text>
          </svg>
        );

      case 'mp-detuned-reactor':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Detuned reactor in series with PFC capacitor">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* 380V MSB Bus */}
            <line x1="40" y1="42" x2="600" y2="42" stroke="#125488" strokeWidth="6" strokeLinecap="round" />
            <text x="44" y="28" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">380V MSB BUSBAR (5th/7th HARMONICS PRESENT)</text>

            {/* Left branch: VFD Aeration Blower */}
            <line x1="150" y1="42" x2="150" y2="82" stroke="#0F1B2D" strokeWidth="2.5" />
            <rect x="78" y="82" width="144" height="54" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="2" />
            <text x="150" y="105" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">VFD BLOWER</text>
            <text x="150" y="122" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">Injects 250 Hz (5th)</text>
            <line x1="150" y1="136" x2="150" y2="162" stroke="#0F1B2D" strokeWidth="2.5" />
            <circle cx="150" cy="184" r="22" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="150" y="188" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">M</text>

            {/* Right branch: Missing reactor + PFC Capacitor Bank */}
            <line x1="435" y1="42" x2="435" y2="74" stroke="#A66200" strokeWidth="2.5" />
            {renderMissingSlot(348, 74, 174, 54, 'SERIES PROTECTION')}
            <line x1="435" y1="128" x2="435" y2="152" stroke="#A66200" strokeWidth="2.5" />
            {/* Capacitor symbol + box */}
            <rect x="355" y="152" width="160" height="54" rx="6" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" />
            <text x="435" y="175" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#A66200">PFC CAPACITOR BANK</text>
            <text x="435" y="192" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#784600">Target PF ≥ 0.90 Lagging</text>
          </svg>
        );

      case 'mp-ats-4pole':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: 4-pole open-transition ATS">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Mains source */}
            <rect x="30" y="34" width="165" height="62" rx="6" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="112" y="60" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#125488">UTILITY MAINS</text>
            <text x="112" y="77" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">L1 · L2 · L3 · N (TN-S)</text>

            {/* Standby Gen */}
            <rect x="30" y="138" width="165" height="62" rx="6" fill="#FDF3E2" stroke="#A66200" strokeWidth="2" />
            <text x="112" y="164" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#A66200">STANDBY GENSET</text>
            <text x="112" y="181" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#784600">L1 · L2 · L3 · N + N-E Bond</text>

            {/* Feeders to missing changeover switch */}
            <path d="M 195 65 L 235 65 L 235 100 L 265 100" stroke="#125488" strokeWidth="3" fill="none" />
            <path d="M 195 169 L 235 169 L 235 134 L 265 134" stroke="#A66200" strokeWidth="3" fill="none" />

            {/* Missing slot */}
            {renderMissingSlot(265, 80, 175, 74, 'CHANGEOVER SWITCH')}

            {/* Output to Essential Bus */}
            <line x1="440" y1="117" x2="476" y2="117" stroke="#157A54" strokeWidth="3.5" />
            <rect x="476" y="72" width="134" height="90" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="543" y="99" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#157A54">ESSENTIAL BUS</text>
            <text x="543" y="117" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• Duty Pump</text>
            <text x="543" y="132" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• SCADA / UPS</text>
            <text x="543" y="147" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#0F5132">• Ex Extract Fan</text>

            <text x="320" y="218" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
              Prevents utility back-feed AND avoids parallel neutral-to-earth circulating currents
            </text>
          </svg>
        );

      case 'mp-chp-lom':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Biogas CHP Loss-of-Mains relay">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Digester */}
            <rect x="28" y="102" width="110" height="84" rx="8" fill="#FEF7D6" stroke="#A66200" strokeWidth="2" />
            <text x="83" y="132" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#A66200">DIGESTER</text>
            <text x="83" y="148" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#784600">CH₄ Biogas</text>
            <text x="83" y="164" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#C03235">Zone 0/1</text>

            <line x1="138" y1="144" x2="174" y2="144" stroke="#A66200" strokeWidth="4" />
            {/* CHP Gen */}
            <rect x="174" y="98" width="114" height="92" rx="8" fill="#FFFFFF" stroke="#157A54" strokeWidth="2" />
            <circle cx="231" cy="134" r="20" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="231" y="138" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#157A54">G</text>
            <text x="231" y="172" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">BIOGAS CHP</text>

            {/* Line to Tie CB */}
            <line x1="288" y1="144" x2="352" y2="144" stroke="#157A54" strokeWidth="3" />
            <rect x="352" y="120" width="82" height="48" rx="5" fill="#FFFFFF" stroke="#C03235" strokeWidth="2" />
            <text x="393" y="141" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#C03235">TIE CB</text>
            <text x="393" y="156" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#7D2527">SYNC (25)</text>

            {/* Missing LoM Relay above Tie CB */}
            <line x1="393" y1="86" x2="393" y2="120" stroke="#C03235" strokeWidth="2" strokeDasharray="4 3" />
            {renderMissingSlot(304, 24, 178, 62, 'ANTI-ISLANDING RELAY')}

            {/* Utility bus */}
            <line x1="434" y1="144" x2="494" y2="144" stroke="#125488" strokeWidth="3" />
            <rect x="494" y="92" width="118" height="104" rx="6" fill="#E6F0F8" stroke="#125488" strokeWidth="2" />
            <text x="553" y="124" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">CLP / HKE</text>
            <text x="553" y="142" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#0F1B2D">11kV / 380V</text>
            <text x="553" y="160" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">Utility Grid</text>

            <text x="320" y="218" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
              Must trip TIE CB instantly if utility mains disconnect
            </text>
          </svg>
        );

      case 'mp-pump-seal':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Submersible pump seal leakage sensor">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            {/* Pump housing */}
            <rect x="86" y="26" width="218" height="184" rx="14" fill="#E6F0F8" stroke="#125488" strokeWidth="2.5" />
            <text x="195" y="48" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#125488">IP68 SUBMERSIBLE PUMP</text>

            {/* Stator chamber */}
            <rect x="104" y="60" width="182" height="46" rx="6" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.5" />
            <text x="195" y="80" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#0F1B2D">Stator Windings</text>
            <text x="195" y="96" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#A66200">PTC Thermal Sensor ✓</text>

            {/* Oil seal chamber with missing slot */}
            <rect x="104" y="116" width="182" height="62" rx="6" fill="#FEF7D6" stroke="#A66200" strokeWidth="1.5" />
            <text x="195" y="130" textAnchor="middle" fontFamily={FONT} fontSize="8.5" fontWeight="600" fill="#784600">Oil Seal Chamber</text>
            {renderMissingSlot(116, 134, 158, 38, 'LEAKAGE SENSOR')}

            {/* Lower mechanical seal */}
            <rect x="104" y="186" width="182" height="16" rx="3" fill="#43546B" />
            <text x="195" y="197.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#FFF">Lower Mech. Seal / Raw Sewage</text>

            {/* Signal to MCC */}
            <line x1="274" y1="153" x2="380" y2="153" stroke="#C03235" strokeWidth="2.5" strokeDasharray="5 3" />
            <rect x="380" y="92" width="215" height="96" rx="8" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="487" y="120" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">MCC PROTECTION</text>
            <text x="487" y="138" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">Receives early alarm / trip</text>
            <text x="487" y="153" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">BEFORE sewage floods</text>
            <text x="487" y="168" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#C03235" fontWeight="600">stator windings</text>
          </svg>
        );

      case 'mp-rcd-upstream':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: Upstream selective RCD grading">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            <line x1="320" y1="16" x2="320" y2="38" stroke="#125488" strokeWidth="3" />
            {/* Missing upstream RCD */}
            {renderMissingSlot(205, 38, 230, 56, 'UPSTREAM SELECTIVE RCD')}

            {/* Sub-board bar */}
            <line x1="320" y1="94" x2="320" y2="118" stroke="#125488" strokeWidth="3" />
            <line x1="120" y1="118" x2="520" y2="118" stroke="#125488" strokeWidth="4" />

            {/* Downstream branches */}
            <line x1="120" y1="118" x2="120" y2="144" stroke="#157A54" strokeWidth="2.5" />
            <rect x="40" y="144" width="160" height="60" rx="6" fill="#E7F5EF" stroke="#157A54" strokeWidth="2" />
            <text x="120" y="167" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#157A54">Socket 1: 30 mA</text>
            <text x="120" y="182" textAnchor="middle" fontFamily={FONT} fontSize="9" fill="#0F5132">Instantaneous (≤40 ms)</text>
            <text x="120" y="196" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#C03235">45 mA fault trips HERE</text>

            <line x1="320" y1="118" x2="320" y2="144" stroke="#125488" strokeWidth="2.5" />
            <rect x="240" y="144" width="160" height="60" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="1.8" />
            <text x="320" y="169" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">Lighting DB</text>
            <text x="320" y="186" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#157A54">Must stay energized</text>

            <line x1="520" y1="118" x2="520" y2="144" stroke="#125488" strokeWidth="2.5" />
            <rect x="440" y="144" width="160" height="60" rx="6" fill="#FFFFFF" stroke="#125488" strokeWidth="1.8" />
            <text x="520" y="169" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#125488">UV / Telemetry</text>
            <text x="520" y="186" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#157A54">Must stay energized</text>
          </svg>
        );

      case 'mp-hv-trip-dc':
        return (
          <svg viewBox="0 0 640 235" role="img" aria-label="Missing-piece diagram: 11kV VCB independent 110V DC tripping bank">
            <rect width="640" height="235" fill="#F8FAFD" rx="8" />
            <text x="320" y="28" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">
              11 kV SUBSTATION FAULT CLEARING DURING TOTAL AC BLACKOUT
            </text>

            {/* VCB */}
            <rect x="36" y="64" width="136" height="82" rx="6" fill="#FFFFFF" stroke="#C03235" strokeWidth="2" />
            <text x="104" y="96" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#C03235">11 kV VCB</text>
            <text x="104" y="114" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">Shunt Trip Coil</text>
            <text x="104" y="130" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#7D2527">25 kA Breaking</text>

            {/* Line to Relay */}
            <line x1="172" y1="105" x2="216" y2="105" stroke="#C03235" strokeWidth="2.5" />
            <rect x="216" y="64" width="150" height="82" rx="6" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
            <text x="291" y="94" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">NUMERICAL RELAY</text>
            <text x="291" y="112" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#43546B">50/51 · 50N/51N</text>
            <text x="291" y="128" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#43546B">87T Diff · 64 REF</text>

            {/* Line to Missing 110V DC Bank */}
            <line x1="366" y1="105" x2="412" y2="105" stroke="#C03235" strokeWidth="2.5" strokeDasharray="5 3" />
            {renderMissingSlot(412, 68, 194, 74, 'AUX. TRIPPING SUPPLY')}

            <rect x="96" y="172" width="448" height="36" rx="6" fill="#EDF1F7" stroke="#D8E0EB" strokeWidth="1" />
            <text x="320" y="194" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
              Requirement: Must stay completely independent from AC mains &amp; SCADA UPS so faults still trip during voltage dips
            </text>
          </svg>
        );
    }
  };

  return (
    <div className="diagram-frame">
      {renderSvg()}
      <div className="diagram-caption">{caption ?? DIAGRAM_CAPTIONS[diagramId]}</div>
    </div>
  );
};
