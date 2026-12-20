import React from 'react';
import type { OptionSymbolId } from '../types';

interface OptionSymbolRendererProps {
  symbolId: OptionSymbolId;
}

const MONO = "'JetBrains Mono', ui-monospace, monospace";

export const OptionSymbolRenderer: React.FC<OptionSymbolRendererProps> = ({ symbolId }) => {
  const renderSymbol = () => {
    switch (symbolId) {
      case 'sym-ex-barrier':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <rect x="12" y="6" width="44" height="26" rx="3" fill="#FFFFFF" stroke="#125488" strokeWidth="1.6" />
            <line x1="2" y1="19" x2="12" y2="19" stroke="#125488" strokeWidth="1.6" />
            <line x1="56" y1="19" x2="66" y2="19" stroke="#125488" strokeWidth="1.6" />
            {/* Resistor + Zener symbol */}
            <rect x="20" y="15" width="12" height="7" fill="none" stroke="#0F1B2D" strokeWidth="1.2" />
            <line x1="12" y1="19" x2="20" y2="19" stroke="#0F1B2D" strokeWidth="1.2" />
            <line x1="32" y1="19" x2="56" y2="19" stroke="#0F1B2D" strokeWidth="1.2" />
            <line x1="42" y1="19" x2="42" y2="30" stroke="#2D964B" strokeWidth="1.2" />
            <polygon points="38,26 46,26 42,20" fill="#125488" />
            <line x1="37" y1="20" x2="47" y2="20" stroke="#125488" strokeWidth="1.2" />
            {/* Earth */}
            <line x1="34" y1="32" x2="34" y2="36" stroke="#2D964B" strokeWidth="1.4" />
            <line x1="28" y1="36" x2="40" y2="36" stroke="#2D964B" strokeWidth="1.4" />
            <line x1="30" y1="39" x2="38" y2="39" stroke="#2D964B" strokeWidth="1.2" />
            <text x="34" y="13" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#125488">Ex ia</text>
          </svg>
        );

      case 'sym-contactor':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            {/* 3 poles */}
            {[20, 34, 48].map((x) => (
              <g key={x} stroke="#0F1B2D" strokeWidth="1.5" fill="none">
                <line x1={x} y1="5" x2={x} y2="16" />
                <line x1={x} y1="16" x2={x - 5} y2="26" />
                <line x1={x} y1="26" x2={x} y2="38" />
                <circle cx={x} cy="16" r="1.4" fill="#0F1B2D" />
              </g>
            ))}
            <line x1="12" y1="21" x2="45" y2="21" stroke="#43546B" strokeWidth="1" strokeDasharray="2 2" />
            <rect x="6" y="17" width="8" height="8" fill="#FFFFFF" stroke="#125488" strokeWidth="1.3" />
            <text x="34" y="42.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">KM</text>
          </svg>
        );

      case 'sym-fuse':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="8" y1="22" x2="60" y2="22" stroke="#0F1B2D" strokeWidth="1.8" />
            <rect x="20" y="14" width="28" height="16" rx="1.5" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.8" />
            <line x1="20" y1="22" x2="48" y2="22" stroke="#C03235" strokeWidth="1.4" />
            <text x="34" y="39" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">FUSE</text>
          </svg>
        );

      case 'sym-capacitor':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="34" y1="4" x2="34" y2="17" stroke="#0F1B2D" strokeWidth="1.8" />
            <line x1="18" y1="17" x2="50" y2="17" stroke="#125488" strokeWidth="2.4" />
            <line x1="18" y1="24" x2="50" y2="24" stroke="#125488" strokeWidth="2.4" />
            <line x1="34" y1="24" x2="34" y2="36" stroke="#0F1B2D" strokeWidth="1.8" />
            <text x="34" y="42.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">CAP</text>
          </svg>
        );

      case 'sym-bus-coupler':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="6" y1="20" x2="23" y2="20" stroke="#125488" strokeWidth="2.8" />
            <line x1="45" y1="20" x2="62" y2="20" stroke="#125488" strokeWidth="2.8" />
            <rect x="23" y="10" width="22" height="20" rx="3" fill="#FDF3E2" stroke="#A66200" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="27" y1="20" x2="39" y2="13" stroke="#A66200" strokeWidth="1.8" />
            <circle cx="40" cy="20" r="1.5" fill="#A66200" />
            <text x="34" y="39" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#A66200">KEY K · N/O</text>
          </svg>
        );

      case 'sym-solid-link':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="6" y1="20" x2="62" y2="20" stroke="#7A4B2A" strokeWidth="5" strokeLinecap="round" />
            <rect x="24" y="13" width="20" height="14" rx="2" fill="#D99B66" stroke="#7A4B2A" strokeWidth="1.2" />
            <circle cx="29" cy="20" r="1.6" fill="#0F1B2D" />
            <circle cx="39" cy="20" r="1.6" fill="#0F1B2D" />
            <text x="34" y="39" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#7A4B2A">SOLID LINK</text>
          </svg>
        );

      case 'sym-rcd-30ma':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="26" y1="4" x2="26" y2="13" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="42" y1="4" x2="42" y2="13" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="26" y1="13" x2="21" y2="21" stroke="#0F1B2D" strokeWidth="1.6" />
            <line x1="42" y1="13" x2="37" y2="21" stroke="#0F1B2D" strokeWidth="1.6" />
            <line x1="26" y1="21" x2="26" y2="33" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="42" y1="21" x2="42" y2="33" stroke="#0F1B2D" strokeWidth="1.5" />
            <ellipse cx="34" cy="27" rx="14" ry="4" fill="none" stroke="#157A54" strokeWidth="1.5" />
            <text x="34" y="41.5" textAnchor="middle" fontFamily={MONO} fontSize="7" fontWeight="700" fill="#157A54">30mA</text>
          </svg>
        );

      case 'sym-rcd-s-type':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="24" y1="4" x2="24" y2="13" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="40" y1="4" x2="40" y2="13" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="24" y1="13" x2="19" y2="21" stroke="#0F1B2D" strokeWidth="1.6" />
            <line x1="40" y1="13" x2="35" y2="21" stroke="#0F1B2D" strokeWidth="1.6" />
            <line x1="24" y1="21" x2="24" y2="32" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="40" y1="21" x2="40" y2="32" stroke="#0F1B2D" strokeWidth="1.5" />
            <ellipse cx="32" cy="26" rx="13" ry="3.8" fill="none" stroke="#A66200" strokeWidth="1.5" />
            <rect x="46" y="10" width="14" height="12" rx="2" fill="#FDF3E2" stroke="#A66200" strokeWidth="1.2" />
            <text x="53" y="19" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill="#A66200">S</text>
            <text x="34" y="41.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#A66200">300mA [S]</text>
          </svg>
        );

      case 'sym-spd':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="10" y1="8" x2="58" y2="8" stroke="#125488" strokeWidth="2" />
            <line x1="34" y1="8" x2="34" y2="14" stroke="#0F1B2D" strokeWidth="1.5" />
            <rect x="27" y="14" width="14" height="16" fill="#FFFFFF" stroke="#C03235" strokeWidth="1.5" />
            <line x1="23" y1="28" x2="45" y2="16" stroke="#C03235" strokeWidth="1.4" />
            <line x1="34" y1="30" x2="34" y2="36" stroke="#2D964B" strokeWidth="1.5" />
            <line x1="26" y1="36" x2="42" y2="36" stroke="#2D964B" strokeWidth="1.5" />
            <line x1="29" y1="39.5" x2="39" y2="39.5" stroke="#2D964B" strokeWidth="1.2" />
            <text x="53" y="25" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#C03235">SPD</text>
          </svg>
        );

      case 'sym-reactor':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <path
              d="M 8 22 L 16 22 A 6 6 0 0 1 28 22 A 6 6 0 0 1 40 22 A 6 6 0 0 1 52 22 L 60 22"
              fill="none"
              stroke="#A66200"
              strokeWidth="2.2"
            />
            <line x1="16" y1="12" x2="52" y2="12" stroke="#0F1B2D" strokeWidth="1.4" />
            <text x="34" y="38" textAnchor="middle" fontFamily={MONO} fontSize="7" fontWeight="700" fill="#A66200">7% L</text>
          </svg>
        );

      case 'sym-transformer':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="8" y1="20" x2="21" y2="20" stroke="#0F1B2D" strokeWidth="1.6" />
            <circle cx="29" cy="20" r="9" fill="none" stroke="#125488" strokeWidth="1.8" />
            <circle cx="39" cy="20" r="9" fill="none" stroke="#125488" strokeWidth="1.8" />
            <line x1="47" y1="20" x2="60" y2="20" stroke="#0F1B2D" strokeWidth="1.6" />
            <text x="34" y="40" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">TX</text>
          </svg>
        );

      case 'sym-overload':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="34" y1="4" x2="34" y2="12" stroke="#0F1B2D" strokeWidth="1.6" />
            <path d="M 34 12 L 26 12 L 26 22 L 42 22 L 42 28 L 34 28 L 34 36" fill="none" stroke="#C03235" strokeWidth="2" />
            <rect x="16" y="10" width="36" height="22" rx="3" fill="none" stroke="#43546B" strokeWidth="1" strokeDasharray="3 2" />
            <text x="34" y="41.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#C03235">O/L</text>
          </svg>
        );

      case 'sym-ats-4p':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <circle cx="14" cy="12" r="2.8" fill="#125488" />
            <circle cx="14" cy="26" r="2.8" fill="#A66200" />
            <circle cx="52" cy="19" r="2.8" fill="#157A54" />
            <line x1="17" y1="12" x2="49" y2="19" stroke="#157A54" strokeWidth="2" />
            <rect x="26" y="21" width="16" height="8" rx="1.5" fill="#FBEAEA" stroke="#C03235" strokeWidth="1" />
            <line x1="34" y1="16" x2="34" y2="21" stroke="#C03235" strokeWidth="1" strokeDasharray="2 1" />
            <text x="34" y="40" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fontWeight="700" fill="#0F1B2D">4P BBM</text>
          </svg>
        );

      case 'sym-switch-3p':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            {[20, 34, 48].map((x) => (
              <g key={x} stroke="#0F1B2D" strokeWidth="1.6">
                <line x1={x} y1="6" x2={x} y2="15" />
                <line x1={x} y1="15" x2={x - 6} y2="25" />
                <line x1={x} y1="25" x2={x} y2="33" />
              </g>
            ))}
            <line x1="14" y1="20" x2="45" y2="20" stroke="#6A7B92" strokeWidth="1" strokeDasharray="2 2" />
            <text x="34" y="41.5" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fontWeight="700" fill="#43546B">3P SW</text>
          </svg>
        );

      case 'sym-isolator-1p':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="12" y1="22" x2="24" y2="22" stroke="#0F1B2D" strokeWidth="2" />
            <line x1="24" y1="22" x2="43" y2="11" stroke="#0F1B2D" strokeWidth="2" />
            <line x1="42" y1="19" x2="46" y2="25" stroke="#0F1B2D" strokeWidth="1.6" />
            <line x1="44" y1="22" x2="56" y2="22" stroke="#0F1B2D" strokeWidth="2" />
            <text x="34" y="39" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fontWeight="700" fill="#43546B">1P ISO</text>
          </svg>
        );

      case 'sym-lom-relay':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <rect x="10" y="7" width="48" height="24" rx="3" fill="#FBEAEA" stroke="#C03235" strokeWidth="1.8" />
            <text x="34" y="22" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill="#C03235">81R/78</text>
            <line x1="34" y1="31" x2="34" y2="39" stroke="#C03235" strokeWidth="1.5" strokeDasharray="2 2" />
            <text x="34" y="41" textAnchor="middle" fontFamily={MONO} fontSize="6.2" fontWeight="700" fill="#C03235">LoM TRIP</text>
          </svg>
        );

      case 'sym-float-switch':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="10" y1="14" x2="32" y2="14" stroke="#0F1B2D" strokeWidth="1.5" />
            <line x1="32" y1="14" x2="48" y2="24" stroke="#125488" strokeWidth="1.8" />
            <circle cx="51" cy="26" r="6" fill="#E6F0F8" stroke="#125488" strokeWidth="1.6" />
            <path d="M 10 31 Q 22 28 34 31 T 58 31" fill="none" stroke="#1D63B8" strokeWidth="1.4" />
            <text x="34" y="41.5" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">FLOAT</text>
          </svg>
        );

      case 'sym-heater':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="8" y1="20" x2="18" y2="20" stroke="#0F1B2D" strokeWidth="1.6" />
            <rect x="18" y="12" width="32" height="16" fill="#FDF3E2" stroke="#A66200" strokeWidth="1.6" />
            <line x1="26" y1="12" x2="26" y2="28" stroke="#A66200" strokeWidth="1.2" />
            <line x1="34" y1="12" x2="34" y2="28" stroke="#A66200" strokeWidth="1.2" />
            <line x1="42" y1="12" x2="42" y2="28" stroke="#A66200" strokeWidth="1.2" />
            <line x1="50" y1="20" x2="60" y2="20" stroke="#0F1B2D" strokeWidth="1.6" />
            <text x="34" y="40" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#A66200">HEATER</text>
          </svg>
        );

      case 'sym-moisture-probe':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <rect x="14" y="8" width="40" height="24" rx="3" fill="#FEF7D6" stroke="#A66200" strokeWidth="1.4" />
            <line x1="28" y1="8" x2="28" y2="25" stroke="#C03235" strokeWidth="2.4" />
            <line x1="40" y1="8" x2="40" y2="25" stroke="#C03235" strokeWidth="2.4" />
            <path d="M 18 24 Q 26 21 34 24 T 50 24" fill="none" stroke="#1D63B8" strokeWidth="1.6" />
            <text x="34" y="41" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#C03235">SEAL H₂O</text>
          </svg>
        );

      case 'sym-ct':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="6" y1="20" x2="62" y2="20" stroke="#0F1B2D" strokeWidth="2.6" />
            <circle cx="34" cy="20" r="11" fill="none" stroke="#125488" strokeWidth="2" />
            <line x1="34" y1="31" x2="34" y2="36" stroke="#125488" strokeWidth="1.4" />
            <text x="34" y="42.5" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fontWeight="700" fill="#125488">CT</text>
          </svg>
        );

      case 'sym-dc-battery':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <line x1="8" y1="19" x2="22" y2="19" stroke="#C03235" strokeWidth="1.8" />
            <line x1="22" y1="9" x2="22" y2="29" stroke="#C03235" strokeWidth="2.2" />
            <line x1="29" y1="14" x2="29" y2="24" stroke="#0F1B2D" strokeWidth="3" />
            <line x1="37" y1="9" x2="37" y2="29" stroke="#C03235" strokeWidth="2.2" />
            <line x1="44" y1="14" x2="44" y2="24" stroke="#0F1B2D" strokeWidth="3" />
            <line x1="44" y1="19" x2="60" y2="19" stroke="#0F1B2D" strokeWidth="1.8" />
            <text x="15" y="14" fontFamily={MONO} fontSize="7" fontWeight="700" fill="#C03235">+</text>
            <text x="34" y="40.5" textAnchor="middle" fontFamily={MONO} fontSize="6.8" fontWeight="700" fill="#C03235">110V DC</text>
          </svg>
        );

      case 'sym-ac-socket':
        return (
          <svg viewBox="0 0 68 44" aria-hidden="true">
            <circle cx="34" cy="19" r="12" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="1.6" />
            <rect x="32.5" y="10" width="3" height="5" fill="#0F1B2D" />
            <rect x="27" y="21" width="5" height="3" fill="#0F1B2D" />
            <rect x="36" y="21" width="5" height="3" fill="#0F1B2D" />
            <text x="34" y="41" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill="#43546B">220V AC</text>
          </svg>
        );
    }
  };

  return <span className="option-symbol-tile">{renderSymbol()}</span>;
};
