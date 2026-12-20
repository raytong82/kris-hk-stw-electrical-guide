import React, { useState } from 'react';
import {
  EARTHING_POINTS,
  EX_ZONES,
  SLD_MODES,
  SLD_NODES,
  STW_STAGES,
} from '../data/schematicsData';
import type { SchematicMode, SchematicSubTab } from '../types';
import { DiagramRenderer } from './DiagramRenderer';

const MONO = "'JetBrains Mono', ui-monospace, monospace";
const FONT = "'Inter', system-ui, sans-serif";

export const SchematicsView: React.FC = () => {
  const [subTab, setSubTab] = useState<SchematicSubTab>('sld');
  const [sldMode, setSldMode] = useState<SchematicMode>('normal');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('lv-msb');
  const [selectedStageId, setSelectedStageId] = useState<string>(STW_STAGES[0].id);
  const [selectedExZoneId, setSelectedExZoneId] = useState<string>(EX_ZONES[1].id);

  const modeCfg = SLD_MODES[sldMode];
  const selectedNode = SLD_NODES[selectedNodeId] ?? SLD_NODES['lv-msb'];
  const selectedStage = STW_STAGES.find((s) => s.id === selectedStageId) ?? STW_STAGES[0];
  const selectedZone = EX_ZONES.find((z) => z.id === selectedExZoneId) ?? EX_ZONES[1];

  const hvColor = (on: boolean) => (on ? '#C03235' : '#9AA9BC');
  const lvColor = (on: boolean) => (on ? '#125488' : '#9AA9BC');
  const essColor = (on: boolean) => (on ? '#157A54' : '#9AA9BC');
  const genColor = (on: boolean) => (on ? '#A66200' : '#9AA9BC');

  const breakerFill = (status: 'CLOSED' | 'OPEN' | 'INTERLOCKED' | 'SYNC') => {
    switch (status) {
      case 'CLOSED':
      case 'SYNC':
        return { bg: '#E7F5EF', stroke: '#157A54', text: '#0F5132' };
      case 'INTERLOCKED':
        return { bg: '#FDF3E2', stroke: '#A66200', text: '#784600' };
      case 'OPEN':
        return { bg: '#EDF1F7', stroke: '#6A7B92', text: '#43546B' };
    }
  };

  return (
    <section aria-label="Interactive engineering schematics">
      <div className="section-header">
        <div>
          <h1 className="section-title">Graphical Engineering Reference</h1>
          <p className="section-desc">
            Explore Hong Kong Sewage Treatment Works electrical architecture — click any switchgear
            block, process stage, or hazardous zone to inspect EMSD CoP (Cap. 406E), DSD/ArchSD EE GS,
            CLP/HKE Supply Rules, and IEC 60079 requirements.
          </p>
        </div>

        <div className="subtab-bar" role="tablist" aria-label="Schematic views">
          <button
            id="subtab-sld"
            role="tab"
            aria-selected={subTab === 'sld'}
            className={`subtab-btn ${subTab === 'sld' ? 'active' : ''}`}
            onClick={() => setSubTab('sld')}
          >
            11kV / 380V Power SLD
          </button>
          <button
            id="subtab-process"
            role="tab"
            aria-selected={subTab === 'process'}
            className={`subtab-btn ${subTab === 'process' ? 'active' : ''}`}
            onClick={() => setSubTab('process')}
          >
            STW Process Map
          </button>
          <button
            id="subtab-hazardous"
            role="tab"
            aria-selected={subTab === 'hazardous'}
            className={`subtab-btn ${subTab === 'hazardous' ? 'active' : ''}`}
            onClick={() => setSubTab('hazardous')}
          >
            Ex Zones &amp; HK Earthing
          </button>
        </div>
      </div>

      {/* ================================================================
          SUB-TAB 1: INTERACTIVE 11kV / 380V SINGLE LINE DIAGRAM
          ================================================================ */}
      {subTab === 'sld' && (
        <div className="schematic-grid">
          <div className="panel" style={{ overflow: 'hidden' }}>
            <div className="mode-bar">
              <div className="mode-buttons" role="group" aria-label="SLD operating mode">
                <button
                  id="sld-mode-normal"
                  className={`mode-btn ${sldMode === 'normal' ? 'active' : ''}`}
                  onClick={() => setSldMode('normal')}
                >
                  <span className="mode-dot" />
                  Normal Mains
                </button>
                <button
                  id="sld-mode-mains-failure"
                  className={`mode-btn mode-fail ${sldMode === 'mains_failure' ? 'active' : ''}`}
                  onClick={() => setSldMode('mains_failure')}
                >
                  <span className="mode-dot" />
                  Mains Failure (Gen)
                </button>
                <button
                  id="sld-mode-tx1-outage"
                  className={`mode-btn mode-tx ${sldMode === 'tx1_outage' ? 'active' : ''}`}
                  onClick={() => setSldMode('tx1_outage')}
                >
                  <span className="mode-dot" />
                  Tx1 Outage (Bus-Coupler)
                </button>
              </div>
              <span
                className={`tag ${
                  sldMode === 'normal'
                    ? 'tag-ok'
                    : sldMode === 'mains_failure'
                    ? 'tag-danger'
                    : 'tag-warn'
                }`}
              >
                {modeCfg.badge}
              </span>
            </div>

            <div className="mode-summary-strip">
              <span>{modeCfg.summary}</span>
            </div>

            <div className="svg-stage">
              <svg viewBox="0 0 760 520" role="img" aria-label="Interactive HK STW 11kV/380V SLD">
                {/* Utility 11kV Feeders */}
                <line
                  x1="195"
                  y1="56"
                  x2="195"
                  y2="92"
                  stroke={hvColor(modeCfg.buses.hvBusA)}
                  strokeWidth="3.5"
                />
                <line
                  x1="565"
                  y1="56"
                  x2="565"
                  y2="92"
                  stroke={hvColor(modeCfg.buses.hvBusB)}
                  strokeWidth="3.5"
                />

                {/* Clickable Node: Utility 11kV */}
                <g
                  id="sld-node-utility-11kv"
                  className={`sld-node ${selectedNodeId === 'utility-11kv' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('utility-11kv')}
                >
                  <rect
                    className="node-box"
                    x="110"
                    y="12"
                    width="540"
                    height="44"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  <text
                    x="380"
                    y="31"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="12"
                    fontWeight="700"
                    fill="#0F1B2D"
                  >
                    CLP / HK ELECTRIC · DUAL 11 kV FEEDERS (50 Hz, 3φ)
                  </text>
                  <text
                    x="380"
                    y="47"
                    textAnchor="middle"
                    fontFamily={FONT}
                    fontSize="10"
                    fill="#43546B"
                  >
                    Feeder A ({modeCfg.buses.hvBusA ? 'LIVE' : 'DEAD'}) · Independent Routes · Feeder B (
                    {modeCfg.buses.hvBusB ? 'LIVE' : 'DEAD'})
                  </text>
                </g>

                {/* HV Switchboard Container */}
                <g
                  id="sld-node-hv-switchgear"
                  className={`sld-node ${selectedNodeId === 'hv-switchgear' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('hv-switchgear')}
                >
                  <rect
                    className="node-box"
                    x="95"
                    y="92"
                    width="570"
                    height="62"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  <text
                    x="380"
                    y="108"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#43546B"
                  >
                    11 kV HV SWITCHBOARD (VCB · 25 kA · 110V DC TRIP)
                  </text>
                  {/* HV Bus A & B */}
                  <line
                    x1="125"
                    y1="130"
                    x2="325"
                    y2="130"
                    stroke={hvColor(modeCfg.buses.hvBusA)}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="435"
                    y1="130"
                    x2="635"
                    y2="130"
                    stroke={hvColor(modeCfg.buses.hvBusB)}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* HV Bus Section breaker */}
                  {(() => {
                    const st = breakerFill(modeCfg.breakers.hvSec.status);
                    return (
                      <g>
                        <rect
                          x="335"
                          y="118"
                          width="90"
                          height="24"
                          rx="4"
                          fill={st.bg}
                          stroke={st.stroke}
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                        />
                        <text
                          x="380"
                          y="134"
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize="9"
                          fontWeight="700"
                          fill={st.text}
                        >
                          HV SEC: {modeCfg.breakers.hvSec.status}
                        </text>
                      </g>
                    );
                  })()}
                  {/* HV Breaker badges */}
                  <text
                    x="195"
                    y="147"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="8.5"
                    fill={modeCfg.breakers.hvA.energized ? '#157A54' : '#6A7B92'}
                  >
                    VCB-A: {modeCfg.breakers.hvA.status}
                  </text>
                  <text
                    x="565"
                    y="147"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="8.5"
                    fill={modeCfg.breakers.hvB.energized ? '#157A54' : '#6A7B92'}
                  >
                    VCB-B: {modeCfg.breakers.hvB.status}
                  </text>
                </g>

                {/* HV to Tx lines */}
                <line
                  x1="195"
                  y1="154"
                  x2="195"
                  y2="178"
                  stroke={hvColor(modeCfg.breakers.inc1.energized || sldMode === 'tx1_outage')}
                  strokeWidth="3"
                />
                <line
                  x1="565"
                  y1="154"
                  x2="565"
                  y2="178"
                  stroke={hvColor(modeCfg.buses.hvBusB)}
                  strokeWidth="3"
                />

                {/* Clickable Node: Transformers */}
                <g
                  id="sld-node-transformers"
                  className={`sld-node ${selectedNodeId === 'transformers' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('transformers')}
                >
                  <rect
                    className="node-box"
                    x="105"
                    y="178"
                    width="550"
                    height="62"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  {/* Tx1 */}
                  <circle
                    cx="195"
                    cy="202"
                    r="13"
                    fill={sldMode === 'tx1_outage' ? '#FBEAEA' : '#FFFFFF'}
                    stroke={sldMode === 'tx1_outage' ? '#C03235' : '#0F1B2D'}
                    strokeWidth="2"
                  />
                  <circle
                    cx="195"
                    cy="218"
                    r="13"
                    fill={sldMode === 'tx1_outage' ? '#FBEAEA' : '#FFFFFF'}
                    stroke={sldMode === 'tx1_outage' ? '#C03235' : '#0F1B2D'}
                    strokeWidth="2"
                  />
                  <text
                    x="222"
                    y="206"
                    fontFamily={MONO}
                    fontSize="11"
                    fontWeight="700"
                    fill={sldMode === 'tx1_outage' ? '#C03235' : '#0F1B2D'}
                  >
                    Tx1 {sldMode === 'tx1_outage' ? '(ISOLATED)' : '(Dyn11)'}
                  </text>
                  <text x="222" y="222" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    11kV / 380V · TN-S
                  </text>

                  {/* Tx2 */}
                  <circle cx="565" cy="202" r="13" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
                  <circle cx="565" cy="218" r="13" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="2" />
                  <text x="415" y="206" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#0F1B2D">
                    Tx2 (100% Duty)
                  </text>
                  <text x="415" y="222" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    11kV / 380V · Dyn11
                  </text>
                </g>

                {/* Tx to LV MSB */}
                <line
                  x1="195"
                  y1="240"
                  x2="195"
                  y2="270"
                  stroke={lvColor(modeCfg.breakers.inc1.energized)}
                  strokeWidth="3.5"
                />
                <line
                  x1="565"
                  y1="240"
                  x2="565"
                  y2="270"
                  stroke={lvColor(modeCfg.breakers.inc2.energized)}
                  strokeWidth="3.5"
                />

                {/* Clickable Node: 380V LV MSB */}
                <g
                  id="sld-node-lv-msb"
                  className={`sld-node ${selectedNodeId === 'lv-msb' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('lv-msb')}
                >
                  <rect
                    className="node-box"
                    x="55"
                    y="270"
                    width="650"
                    height="92"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  <text
                    x="380"
                    y="288"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="10"
                    fontWeight="700"
                    fill="#0F1B2D"
                  >
                    380V LV MAIN SWITCHBOARD (FORM 4b · 50 kA · 2-OF-3 INTERLOCK)
                  </text>

                  {/* ACB-1 */}
                  {(() => {
                    const st = breakerFill(modeCfg.breakers.inc1.status);
                    return (
                      <g>
                        <rect
                          x="150"
                          y="296"
                          width="90"
                          height="24"
                          rx="4"
                          fill={st.bg}
                          stroke={st.stroke}
                          strokeWidth="1.6"
                        />
                        <text
                          x="195"
                          y="312"
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize="9.5"
                          fontWeight="700"
                          fill={st.text}
                        >
                          ACB-1: {modeCfg.breakers.inc1.status}
                        </text>
                      </g>
                    );
                  })()}

                  {/* ACB-2 */}
                  {(() => {
                    const st = breakerFill(modeCfg.breakers.inc2.status);
                    return (
                      <g>
                        <rect
                          x="520"
                          y="296"
                          width="90"
                          height="24"
                          rx="4"
                          fill={st.bg}
                          stroke={st.stroke}
                          strokeWidth="1.6"
                        />
                        <text
                          x="565"
                          y="312"
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize="9.5"
                          fontWeight="700"
                          fill={st.text}
                        >
                          ACB-2: {modeCfg.breakers.inc2.status}
                        </text>
                      </g>
                    );
                  })()}

                  {/* LV Bus A & B */}
                  <line
                    x1="80"
                    y1="336"
                    x2="315"
                    y2="336"
                    stroke={lvColor(modeCfg.buses.lvBusA)}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="445"
                    y1="336"
                    x2="680"
                    y2="336"
                    stroke={lvColor(modeCfg.buses.lvBusB)}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <text x="84" y="354" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={lvColor(modeCfg.buses.lvBusA)}>
                    BUS A {modeCfg.buses.lvBusA ? '(LIVE)' : '(DEAD)'}
                  </text>
                  <text x="595" y="354" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={lvColor(modeCfg.buses.lvBusB)}>
                    BUS B {modeCfg.buses.lvBusB ? '(LIVE)' : '(DEAD)'}
                  </text>

                  {/* Bus-Coupler */}
                  {(() => {
                    const st = breakerFill(modeCfg.breakers.coupler.status);
                    return (
                      <g>
                        <rect
                          x="315"
                          y="322"
                          width="130"
                          height="28"
                          rx="4"
                          fill={st.bg}
                          stroke={st.stroke}
                          strokeWidth="1.8"
                          strokeDasharray={modeCfg.breakers.coupler.status === 'CLOSED' ? 'none' : '4 2'}
                        />
                        <text
                          x="380"
                          y="335"
                          textAnchor="middle"
                          fontFamily={MONO}
                          fontSize="9"
                          fontWeight="700"
                          fill={st.text}
                        >
                          COUPLER: {modeCfg.breakers.coupler.status}
                        </text>
                        <text
                          x="380"
                          y="346"
                          textAnchor="middle"
                          fontFamily={FONT}
                          fontSize="8"
                          fill={st.text}
                        >
                          {modeCfg.breakers.coupler.note}
                        </text>
                      </g>
                    );
                  })()}
                </g>

                {/* Outgoing vertical lines from LV Bus */}
                <line x1="120" y1="362" x2="120" y2="398" stroke={lvColor(modeCfg.buses.lvBusA)} strokeWidth="3" />
                <line x1="275" y1="362" x2="275" y2="398" stroke={lvColor(modeCfg.buses.lvBusA)} strokeWidth="3" />
                <line x1="470" y1="362" x2="470" y2="398" stroke={lvColor(modeCfg.buses.lvBusB)} strokeWidth="3" />
                <line x1="630" y1="362" x2="630" y2="398" stroke={genColor(modeCfg.buses.chpFeeder)} strokeWidth="3" />

                {/* Clickable Node: Standby Gen & ATS */}
                <g
                  id="sld-node-standby-gen"
                  className={`sld-node ${selectedNodeId === 'standby-gen' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('standby-gen')}
                >
                  <rect
                    className="node-box"
                    x="30"
                    y="398"
                    width="176"
                    height="96"
                    rx="7"
                    fill="#FFFFFF"
                    stroke={modeCfg.buses.genFeeder ? '#A66200' : '#B8C5D6'}
                    strokeWidth={modeCfg.buses.genFeeder ? '2.4' : '1.6'}
                  />
                  <text x="118" y="420" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">
                    STANDBY GEN + ATS
                  </text>
                  <text x="118" y="436" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    4-Pole Open Transition
                  </text>
                  <rect
                    x="48"
                    y="448"
                    width="140"
                    height="22"
                    rx="4"
                    fill={modeCfg.buses.genFeeder ? '#FDF3E2' : '#EDF1F7'}
                  />
                  <text
                    x="118"
                    y="463"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="9"
                    fontWeight="700"
                    fill={modeCfg.buses.genFeeder ? '#A66200' : '#43546B'}
                  >
                    {modeCfg.breakers.atsGen.note}
                  </text>
                  <text x="118" y="484" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#157A54">
                    Essential Bus: {modeCfg.buses.essentialBus ? 'LIVE' : 'DEAD'}
                  </text>
                </g>

                {/* Essential bus link to UPS/DC */}
                <line
                  x1="206"
                  y1="446"
                  x2="220"
                  y2="446"
                  stroke={essColor(modeCfg.buses.essentialBus)}
                  strokeWidth="3"
                />

                {/* Clickable Node: MCC / VFD */}
                <g
                  id="sld-node-mcc-vfd"
                  className={`sld-node ${selectedNodeId === 'mcc-vfd' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('mcc-vfd')}
                >
                  <rect
                    className="node-box"
                    x="220"
                    y="398"
                    width="160"
                    height="96"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  <text x="300" y="420" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">
                    FORM 4b MCC / VFD
                  </text>
                  <text x="300" y="438" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    Sewage Pumps (IP68)
                  </text>
                  <text x="300" y="453" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    Aeration Blowers (DO)
                  </text>
                  <text x="300" y="468" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    Screens &amp; UV Ballasts
                  </text>
                  <text x="300" y="485" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#125488">
                    Type 2 Coord. · N+1
                  </text>
                </g>

                {/* Clickable Node: PFC / AHF */}
                <g
                  id="sld-node-pfc-ahf"
                  className={`sld-node ${selectedNodeId === 'pfc-ahf' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('pfc-ahf')}
                >
                  <rect
                    className="node-box"
                    x="396"
                    y="398"
                    width="152"
                    height="96"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#B8C5D6"
                    strokeWidth="1.6"
                  />
                  <text x="472" y="420" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">
                    PFC &amp; AHF
                  </text>
                  <text x="472" y="438" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    7% Detuned (189 Hz)
                  </text>
                  <text x="472" y="453" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    Active Harmonic Filter
                  </text>
                  <text x="472" y="483" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#157A54">
                    PF ≥ 0.90 Lagging
                  </text>
                </g>

                {/* Clickable Node: Biogas CHP */}
                <g
                  id="sld-node-biogas-chp"
                  className={`sld-node ${selectedNodeId === 'biogas-chp' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('biogas-chp')}
                >
                  <rect
                    className="node-box"
                    x="564"
                    y="398"
                    width="166"
                    height="96"
                    rx="7"
                    fill="#FFFFFF"
                    stroke={modeCfg.buses.chpFeeder ? '#157A54' : '#C03235'}
                    strokeWidth="1.8"
                  />
                  <text x="647" y="420" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="#0F1B2D">
                    BIOGAS CHP GEN
                  </text>
                  <text x="647" y="438" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fill="#43546B">
                    CH₄ Digester Fuel
                  </text>
                  <rect
                    x="580"
                    y="448"
                    width="134"
                    height="22"
                    rx="4"
                    fill={modeCfg.buses.chpFeeder ? '#E7F5EF' : '#FBEAEA'}
                  />
                  <text
                    x="647"
                    y="463"
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="8.8"
                    fontWeight="700"
                    fill={modeCfg.buses.chpFeeder ? '#157A54' : '#C03235'}
                  >
                    {modeCfg.breakers.chpCb.note}
                  </text>
                  <text x="647" y="484" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#43546B">
                    81R / 78 / 32 / 25
                  </text>
                </g>

                {/* Bottom link / UPS badge */}
                <g
                  id="sld-node-ups-dc"
                  className={`sld-node ${selectedNodeId === 'ups-dc' ? 'selected' : ''}`}
                  onClick={() => setSelectedNodeId('ups-dc')}
                >
                  <rect
                    className="node-box"
                    x="30"
                    y="499"
                    width="700"
                    height="20"
                    rx="5"
                    fill="#E7F5EF"
                    stroke="#157A54"
                    strokeWidth="1.4"
                  />
                  <text x="380" y="512.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="#0F5132">
                    ONLINE UPS (PLC / SCADA / GAS DETECT) + INDEPENDENT 110V DC TRIP BANK — CLICK TO INSPECT
                  </text>
                </g>
              </svg>
            </div>

            <div className="legend-row">
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: '#C03235' }} />
                11 kV Energized
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: '#125488' }} />
                380 V LV Energized
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: '#157A54' }} />
                Essential / Synced
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: '#9AA9BC' }} />
                De-energized / Open
              </span>
            </div>
          </div>

          {/* Right-hand Engineering Inspector */}
          <aside className="panel inspector-sticky" aria-label="Selected component specifications">
            <div className="panel-header">
              <div>
                <div className="panel-title">{selectedNode.label}</div>
                <span className="tag tag-accent" style={{ marginTop: 6 }}>
                  {selectedNode.voltage}
                </span>
              </div>
            </div>
            <div className="panel-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {selectedNode.role}
              </p>

              <div className="inspector-kv">
                <div className="kv-box">
                  <div className="kv-label">Typical Rating</div>
                  <div className="kv-value">{selectedNode.typicalRating}</div>
                </div>
                <div className="kv-box">
                  <div className="kv-label">Quick Jump</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                    <button
                      className="btn btn-sm"
                      style={{ padding: '2px 7px', fontSize: '0.7rem' }}
                      onClick={() => setSelectedNodeId('ups-dc')}
                    >
                      UPS/DC
                    </button>
                    <button
                      className="btn btn-sm"
                      style={{ padding: '2px 7px', fontSize: '0.7rem' }}
                      onClick={() => setSelectedNodeId('biogas-chp')}
                    >
                      CHP
                    </button>
                    <button
                      className="btn btn-sm"
                      style={{ padding: '2px 7px', fontSize: '0.7rem' }}
                      onClick={() => setSelectedNodeId('mcc-vfd')}
                    >
                      MCC
                    </button>
                  </div>
                </div>
              </div>

              <div className="inspector-block">
                <h4>Hong Kong Guidelines</h4>
                <ul className="clean-list">
                  {selectedNode.hkGuidelines.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>

              <div className="inspector-block">
                <h4>Protection &amp; Interlocking</h4>
                <ul className="clean-list">
                  {selectedNode.protectionAndInterlock.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="inspector-block">
                <h4>STW Design Notes</h4>
                <ul className="clean-list">
                  {selectedNode.designNotes.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="pitfall-box">
                <strong>Common Exam / Site Pitfalls</strong>
                <ul className="clean-list" style={{ color: '#6B4100' }}>
                  {selectedNode.commonPitfalls.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ================================================================
          SUB-TAB 2: STW PROCESS-TO-ELECTRICAL MAP
          ================================================================ */}
      {subTab === 'process' && (
        <div className="schematic-grid">
          <div className="panel" style={{ overflow: 'hidden' }}>
            <div className="panel-header">
              <div className="panel-title">8-Stage Sewage Treatment Electrical Flow</div>
              <span className="tag">Click any stage to inspect</span>
            </div>
            <div className="process-strip">
              {STW_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  id={`stage-card-${stage.id}`}
                  className={`stage-card ${selectedStageId === stage.id ? 'selected' : ''}`}
                  onClick={() => setSelectedStageId(stage.id)}
                >
                  <span className="stage-num">STAGE {String(stage.order).padStart(2, '0')}</span>
                  <span className="stage-name">{stage.shortName}</span>
                  <span className="stage-meta">{stage.typicalPower}</span>
                </button>
              ))}
            </div>
            {selectedStage.keyDiagramId && (
              <div style={{ padding: '0 16px 16px' }}>
                <DiagramRenderer diagramId={selectedStage.keyDiagramId} />
              </div>
            )}
          </div>

          <aside className="panel inspector-sticky" aria-label="Selected STW stage details">
            <div className="panel-header">
              <div>
                <span className="tag tag-accent">STAGE {selectedStage.order} OF 8</span>
                <div className="panel-title" style={{ marginTop: 6 }}>
                  {selectedStage.name}
                </div>
              </div>
            </div>
            <div className="panel-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {selectedStage.processSummary}
              </p>

              <div className="inspector-kv">
                <div className="kv-box">
                  <div className="kv-label">Typical Load</div>
                  <div className="kv-value">{selectedStage.typicalPower}</div>
                </div>
                <div className="kv-box">
                  <div className="kv-label">Redundancy</div>
                  <div className="kv-value" style={{ fontSize: '0.76rem' }}>
                    {selectedStage.redundancy}
                  </div>
                </div>
              </div>

              <div className="inspector-block">
                <h4>Primary Electrical Loads</h4>
                <ul className="clean-list">
                  {selectedStage.primaryLoads.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>

              <div className="inspector-block">
                <h4>Starting Method &amp; Rating</h4>
                <ul className="clean-list">
                  <li>
                    <strong>Starting:</strong> {selectedStage.startingMethod}
                  </li>
                  <li>
                    <strong>IP / Ex Rating:</strong> {selectedStage.ipAndExRating}
                  </li>
                  <li>
                    <strong>H₂S / Corrosion:</strong> {selectedStage.corrosionProtection}
                  </li>
                </ul>
              </div>

              <div className="inspector-block">
                <h4>HK Standards &amp; References</h4>
                <ul className="clean-list">
                  {selectedStage.hkReferences.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ================================================================
          SUB-TAB 3: HAZARDOUS AREAS (Ex) & HK EARTHING
          ================================================================ */}
      {subTab === 'hazardous' && (
        <div>
          <div className="schematic-grid">
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">IEC 60079 Hazardous Area Classification (Wet Well &amp; Digester)</div>
                <span className="tag tag-warn">CH₄ (IIA T1) + H₂S (IIB T3)</span>
              </div>
              <div className="panel-body">
                <DiagramRenderer diagramId="wetwell-ex-zones" />
                <div className="ex-zone-pills">
                  {EX_ZONES.map((z) => (
                    <button
                      key={z.id}
                      id={`ex-zone-btn-${z.id}`}
                      className={`ex-pill-btn ${selectedExZoneId === z.id ? 'active' : ''}`}
                      onClick={() => setSelectedExZoneId(z.id)}
                    >
                      <div className="ex-pill-label">
                        <span className="ex-dot" style={{ background: z.colorToken }} />
                        {z.zone}
                      </div>
                      <div className="ex-pill-sub">{z.epl.split(' ')[0]} Protection</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="panel inspector-sticky" aria-label="Selected hazardous zone details">
              <div className="panel-header">
                <div>
                  <span
                    className="tag"
                    style={{
                      background: `${selectedZone.colorToken}18`,
                      color: selectedZone.colorToken,
                      borderColor: `${selectedZone.colorToken}55`,
                    }}
                  >
                    {selectedZone.zone.toUpperCase()}
                  </span>
                  <div className="panel-title" style={{ marginTop: 6 }}>
                    {selectedZone.label}
                  </div>
                </div>
              </div>
              <div className="panel-body">
                <div className="inspector-kv">
                  <div className="kv-box">
                    <div className="kv-label">Gas Group / Temp</div>
                    <div className="kv-value" style={{ fontSize: '0.75rem' }}>
                      {selectedZone.gasGroupAndTemp}
                    </div>
                  </div>
                  <div className="kv-box">
                    <div className="kv-label">EPL</div>
                    <div className="kv-value" style={{ fontSize: '0.75rem' }}>
                      {selectedZone.epl}
                    </div>
                  </div>
                </div>

                <div className="inspector-block">
                  <h4>Typical STW Locations</h4>
                  <ul className="clean-list">
                    {selectedZone.locations.map((loc) => (
                      <li key={loc}>{loc}</li>
                    ))}
                  </ul>
                </div>

                <div className="inspector-block">
                  <h4>Permitted Equipment</h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                    {selectedZone.permittedEquipment}
                  </p>
                </div>

                <div className="pitfall-box">
                  <strong>HK DSD / Site Note</strong>
                  {selectedZone.hkNotes}
                </div>
              </div>
            </aside>
          </div>

          {/* HK Cable Color Code & Earthing Reference */}
          <div className="panel" style={{ marginTop: 20 }}>
            <div className="panel-header">
              <div className="panel-title">Hong Kong Cable Color Code (EMSD CoP Cap. 406E — Code 13A)</div>
              <span className="tag tag-accent">380V / 220V · 3φ 4-Wire</span>
            </div>
            <div className="panel-body">
              <DiagramRenderer diagramId="hk-cable-colors" />
            </div>
          </div>

          <div className="stacked-diagrams">
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">TN-S Earth Fault Loop (Zs)</div>
                <span className="tag">ADS 0.4s / 5s</span>
              </div>
              <div className="panel-body">
                <DiagramRenderer diagramId="tns-fault-loop" />
              </div>
            </div>
            <div className="panel">
              <div className="panel-header">
                <div className="panel-title">RCD Time &amp; Current Grading</div>
                <span className="tag">300mA S-Type → 30mA</span>
              </div>
              <div className="panel-body">
                <DiagramRenderer diagramId="rcd-selectivity" />
              </div>
            </div>
          </div>

          <div className="stacked-diagrams">
            {EARTHING_POINTS.map((pt) => (
              <div key={pt.id} className="panel">
                <div className="panel-header">
                  <div className="panel-title">{pt.title}</div>
                  <span className="tag tag-accent">{pt.tag}</span>
                </div>
                <div className="panel-body">
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: 10 }}>
                    {pt.summary}
                  </p>
                  <ul className="clean-list">
                    {pt.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 12, fontFamily: MONO, fontSize: '0.74rem', color: 'var(--accent-primary)' }}>
                    Ref: {pt.hkStandard}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
