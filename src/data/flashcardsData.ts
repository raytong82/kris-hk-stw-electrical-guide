import type { Flashcard } from '../types';

export const FLASHCARDS_DATA: Flashcard[] = [
  {
    id: 'fc-01',
    category: 'power',
    title: '2-out-of-3 LV Interlock',
    frontPrompt: 'Why must a dual-transformer 380V MSB use a 2-out-of-3 interlock across Incomer 1, Incomer 2, and the Bus-Coupler?',
    backAnswer:
      'Closing all three breakers simultaneously parallels Tx1 and Tx2 onto the same busbar. That roughly doubles the prospective short-circuit fault current (e.g., from ~35 kA to ~70 kA), exceeding the MSB’s 50 kA rating and risking catastrophic arc flash. Castell mechanical keys + electrical interlocks guarantee at most 2 breakers can close.',
    keyFormulaOrRule: 'Max closed = 2 of {ACB-1, ACB-2, Bus-Coupler}',
    hkStandard: 'DSD / ArchSD EE GS · EMSD CoP Cap. 406E',
    diagramId: 'sld-interlock',
  },
  {
    id: 'fc-02',
    category: 'power',
    title: 'HK Nominal Voltage & Frequency',
    frontPrompt: 'What are the standard low-voltage (LV) and medium-voltage (HV) supply levels for a Hong Kong STW?',
    backAnswer:
      'CLP Power and HK Electric supply large STWs at 11 kV (3-phase, 50 Hz) — or 132 kV for mega-plants — stepped down via Dyn11 transformers to 380 V line-to-line / 220 V line-to-neutral, 3-phase 4-wire, 50 Hz.',
    keyFormulaOrRule: 'UL = 380 V · U0 = 220 V · f = 50 Hz · Dyn11',
    hkStandard: 'CLP / HKE Supply Rules · EMSD CoP Cap. 406E',
  },
  {
    id: 'fc-03',
    category: 'power',
    title: '4-Pole Open-Transition ATS',
    frontPrompt: 'Why is a 4-pole (switching L1, L2, L3 and Neutral) open-transition ATS preferred for a standby diesel generator?',
    backAnswer:
      'Because the standby generator’s neutral is bonded to earth when running islanded. A 3-pole switch leaves utility and generator neutrals linked together, creating parallel neutral-earth paths that cause stray earth currents and nuisance earth-fault tripping.',
    keyFormulaOrRule: '4-Pole Break-Before-Make · Start ≤ 15 s',
    hkStandard: 'EMSD CoP Cap. 406E · Code 11 & 16',
    diagramId: 'ats-transfer',
  },
  {
    id: 'fc-04',
    category: 'power',
    title: 'Biogas CHP Loss-of-Mains (LoM)',
    frontPrompt: 'What happens if CLP/HKE 11kV mains fail while an anaerobic-digester biogas CHP generator is running in parallel?',
    backAnswer:
      'Loss-of-Mains protection — RoCoF (ANSI 81R) and Vector Shift (ANSI 78) — must immediately trip the CHP tie breaker. Otherwise the CHP could dangerously back-energize the utility line ("unintended islanding") while utility engineers are working on it.',
    keyFormulaOrRule: 'ANSI 81R (RoCoF) + 78 (Vector Shift) + 32 (Reverse Power) + 25 (Sync)',
    hkStandard: 'CLP / HKE Embedded Generation Rules',
    diagramId: 'biogas-chp-sync',
  },
  {
    id: 'fc-05',
    category: 'power',
    title: '110V DC Bank vs. Online UPS',
    frontPrompt: 'Why does an STW switchroom have BOTH an online AC UPS and a separate 110V DC battery bank?',
    backAnswer:
      'The online double-conversion UPS powers SCADA/PLC servers, telemetry, and gas detectors (zero-break 220V AC). The independent 110V DC floating battery powers HV/LV circuit breaker trip coils and protection relays so a severe fault can still be cleared during a total AC blackout.',
    keyFormulaOrRule: 'AC Blackout ≠ Lost Tripping Power (110V DC isolated)',
    hkStandard: 'ArchSD EE GS · IEC 62271-200',
    diagramId: 'scada-ups-dc',
  },
  {
    id: 'fc-06',
    category: 'power',
    title: 'N+1 Pump Redundancy',
    frontPrompt: 'What does "N+1 redundancy" (or 2D+1S) mean in DSD sewage pumping station electrical design?',
    backAnswer:
      'If peak wet-weather flow requires N pumps running, the station installs at least N+1 identical pumps — each fed by its own MCC starter, breaker, and feeder — so one pump or VFD can fail or enter maintenance without losing design pumping capacity.',
    keyFormulaOrRule: 'Duty (N) + Standby (1) → Independent MCC feeders',
    hkStandard: 'DSD Sewerage Manual (Storm & Foul Flow)',
  },
  {
    id: 'fc-07',
    category: 'motors',
    title: 'Form 4b MCC Internal Separation',
    frontPrompt: 'What distinguishes Form 4b internal separation in a DSD / ArchSD Motor Control Centre (MCC)?',
    backAnswer:
      'Form 4b separates: (1) Busbars from functional units, (2) Functional units from each other, AND (3) Outgoing cable terminals into their own individual shrouded compartments. Technicians can safely terminate or maintain one sewage pump feeder without shutting down the whole MCC.',
    keyFormulaOrRule: 'Busbar | Unit A | Unit B | Individual Terminal Compartments',
    hkStandard: 'ArchSD EE GS · IEC 61439-2 Form 4b',
    diagramId: 'mcc-form4b',
  },
  {
    id: 'fc-08',
    category: 'motors',
    title: 'VFD Harmonics & Detuned PFC',
    frontPrompt: 'Why must you NEVER connect plain undtuned PFC capacitor banks onto an STW busbar loaded with large VFD blowers?',
    backAnswer:
      'VFDs draw 5th, 7th, 11th & 13th harmonic currents. Plain capacitors can form a parallel resonant tank with the transformer inductance right at the 5th/7th harmonic, amplifying currents and exploding capacitors. Always use 7% (189 Hz) or 14% (134 Hz) detuned reactors plus Active Harmonic Filters (AHF).',
    keyFormulaOrRule: 'p = 7% → fr ≈ 189 Hz (blocks 5th = 250 Hz resonance)',
    hkStandard: 'CLP / HKE Supply Rules (PF ≥ 0.85) · IEEE 519 ref.',
    diagramId: 'vfd-harmonics',
  },
  {
    id: 'fc-09',
    category: 'motors',
    title: 'Motor Starting Methods & CLP Limits',
    frontPrompt: 'Compare typical starting current multiples for DOL, Star-Delta, Soft Starter, and VFD on an STW pump/blower.',
    backAnswer:
      'DOL draws 6–8× FLA (only permitted by CLP/HKE for small motors). Star-Delta cuts inrush to ~2–3× FLA but produces a torque transient during changeover. Soft Starters ramp voltage (~2–3.5× FLA). VFDs start smoothly at ~1.0–1.5× FLA and optimize energy for variable sewage flow.',
    keyFormulaOrRule: 'DOL: 6–8× · Y-Δ: 2–3× · Soft: 2–3.5× · VFD: 1.0–1.5× FLA',
    hkStandard: 'CLP / HKE Supply Rules (Starting Current Limits)',
    diagramId: 'motor-starting-curves',
  },
  {
    id: 'fc-10',
    category: 'motors',
    title: 'Submersible Pump Dual Protection',
    frontPrompt: 'Beyond standard overload protection, which two internal sensors protect an IP68 submersible sewage pump?',
    backAnswer:
      '1) Stator thermal sensors (PTC thermistors or bimetallic Klixon) to trip if the motor overheats when unsubmerged or jammed. 2) Seal moisture/leakage electrode (float/conductivity probe) in the oil chamber to alarm/trip when sewage breaches the mechanical seal before destroying the windings.',
    keyFormulaOrRule: 'Overload + PTC Thermal + Seal Moisture Relay',
    hkStandard: 'DSD E&M Spec · IP68 Continuous Immersion',
    diagramId: 'submersible-pump-protection',
  },
  {
    id: 'fc-11',
    category: 'motors',
    title: 'Type 2 Coordination',
    frontPrompt: 'What does IEC 60947-4-1 Type 2 coordination require for an STW pump motor starter?',
    backAnswer:
      'Under a short circuit, the starter must pose no danger to persons or installation and must remain suitable for further use immediately after fault clearance (contact welding is permitted only if easily separable without replacing the contactor). Crucial for rapid recovery of sewage pumping.',
    keyFormulaOrRule: 'Type 2 = Reusable after fault (vs Type 1 = replacement allowed)',
    hkStandard: 'ArchSD EE GS · IEC 60947-4-1',
  },
  {
    id: 'fc-12',
    category: 'motors',
    title: 'CLP / HKE Power Factor Rule',
    frontPrompt: 'What is the minimum power factor required by CLP Power and HK Electric to avoid reactive power penalties?',
    backAnswer:
      'At least 0.85 lagging (practically designed to 0.90–0.95 lagging). Beware of over-correction into a LEADING power factor during light night-time sewage flows, which causes voltage rise and instability.',
    keyFormulaOrRule: 'Design target: 0.90 – 0.95 lagging (never leading)',
    hkStandard: 'CLP / HKE Supply Rules',
  },
  {
    id: 'fc-13',
    category: 'cop',
    title: 'WR1 vs. WR2 Certificates',
    frontPrompt: 'When are WR1 and WR2 statutory certificates required under Hong Kong Electricity (Wiring) Regulations?',
    backAnswer:
      'WR1 (Work Completion Certificate) is issued after completing new fixed electrical work or alterations before energizing. WR2 (Periodic Test Certificate) verifies ongoing safety periodically (every 5 years for most fixed installations >100 A; every 12 months for certain public/HV/hazardous categories).',
    keyFormulaOrRule: 'WR1 = New/Altered · WR2 = Periodic Inspection',
    hkStandard: 'Cap. 406E Reg. 19 & Reg. 20',
  },
  {
    id: 'fc-14',
    category: 'cop',
    title: 'HK REW Grades (A, B, C, H)',
    frontPrompt: 'What are the scope limits of Hong Kong Registered Electrical Worker (REW) Grades A, B, C, and H?',
    backAnswer:
      'Grade A: LV up to 400 A. Grade B: LV up to 2500 A. Grade C: Unlimited LV (>2500 A). Grade H: High Voltage (>1000 V AC or >1500 V DC) — mandatory for switching, testing, and certifying 11 kV STW switchrooms.',
    keyFormulaOrRule: 'A ≤400A · B ≤2500A · C >2500A LV · H = HV (>1kV)',
    hkStandard: 'Electricity (Registration) Regulations Cap. 406D',
  },
  {
    id: 'fc-15',
    category: 'cop',
    title: 'HK 3-Phase Cable Color Code',
    frontPrompt: 'What are the mandatory Hong Kong cable insulation colors for a 380V/220V 3-phase 4-wire installation?',
    backAnswer:
      'L1 = Brown, L2 = Black, L3 = Grey, Neutral (N) = Blue, Protective Earth (PE) = Green/Yellow striped. (Replaced legacy Red/Yellow/Blue/Black in HK from 2007–2009; caution labels are required when interfacing with legacy boards.)',
    keyFormulaOrRule: 'L1 Brown · L2 Black · L3 Grey · N Blue · PE Green/Yellow',
    hkStandard: 'EMSD CoP Cap. 406E — Code 13A',
    diagramId: 'hk-cable-colors',
  },
  {
    id: 'fc-16',
    category: 'cop',
    title: 'IP Ratings in STW Plants',
    frontPrompt: 'Match the minimum IP ratings to: (a) indoor MCC room, (b) outdoor/washdown screen room, and (c) submerged raw sewage pump.',
    backAnswer:
      '(a) Indoor MCC/VFD room: IP42–IP54. (b) Outdoor / hose-washdown screen & grit panels: IP65 or IP66. (c) Submersible wet-well pumps: IP68 (dust-tight + continuous immersion under specified head).',
    keyFormulaOrRule: 'Indoor IP54 · Washdown IP65/66 · Submerged IP68',
    hkStandard: 'ArchSD EE GS · IEC 60529',
  },
  {
    id: 'fc-17',
    category: 'cop',
    title: 'Anti-Condensation Heaters',
    frontPrompt: 'Why are thermostatically/humidistat-controlled space heaters installed inside HK STW switchboards and idle motors?',
    backAnswer:
      'Hong Kong has high coastal humidity (often >85% RH). When a standby pump or VFD panel cools down, condensation forms on HV/LV insulators and windings, slashing insulation resistance (IR) and triggering flashovers or earth faults on startup.',
    keyFormulaOrRule: 'Interlock heater ON when motor/breaker is OFF',
    hkStandard: 'ArchSD EE GS · DSD Tropicalization Practice',
  },
  {
    id: 'fc-18',
    category: 'hazardous',
    title: 'IEC 60079 Zone 0, 1 & 2',
    frontPrompt: 'How do IEC 60079 Zone 0, Zone 1, and Zone 2 differ in a sewage treatment works?',
    backAnswer:
      'Zone 0: Explosive gas present continuously or for long periods (e.g., inside biogas digester headspace). Zone 1: Likely during normal operation (e.g., wet well interior, relief vents). Zone 2: Unlikely in normal operation and brief if present (e.g., ventilated CHP room or outer hatch perimeter).',
    keyFormulaOrRule: 'Zone 0 → Ga (Ex ia) · Zone 1 → Gb (Ex d/e/ia) · Zone 2 → Gc (Ex n)',
    hkStandard: 'IEC 60079-10-1 · IEC 60079-14',
    diagramId: 'wetwell-ex-zones',
  },
  {
    id: 'fc-19',
    category: 'hazardous',
    title: 'Why Ex d IIB T3 (Not Just IIA T1)?',
    frontPrompt: 'Methane (CH₄) is Gas Group IIA and T1 (450°C). Why do HK DSD specs normally require IIB T3 equipment in sewage wet wells?',
    backAnswer:
      'Raw sewage and septage also release hydrogen sulphide (H₂S), which belongs to Gas Group IIB (more easily ignited gap) and temperature class T3 (200°C surface limit). Selecting IIB T3 safely covers both CH₄ and H₂S hazards.',
    keyFormulaOrRule: 'CH₄ = IIA T1 · H₂S = IIB T3 → Specify IIB T3',
    hkStandard: 'IEC 60079-20-1 · DSD Hazardous Area Practice',
  },
  {
    id: 'fc-20',
    category: 'hazardous',
    title: 'Ex ia Intrinsic Safety Barrier',
    frontPrompt: 'How does an Ex ia level transmitter operate safely inside a Zone 0 / Zone 1 sewage wet well?',
    backAnswer:
      'An intrinsically safe barrier (Zener diode or galvanic isolator) mounted in the Safe Area limits BOTH voltage and current entering the hazardous zone so that even under two simultaneous faults, the electrical/thermal energy cannot produce a spark capable of igniting CH₄ or H₂S.',
    keyFormulaOrRule: 'Safe Area Barrier → Blue Jacket Cable → Zone 0/1 Sensor',
    hkStandard: 'IEC 60079-11 (Ex ia)',
    diagramId: 'wetwell-ex-zones',
  },
  {
    id: 'fc-21',
    category: 'hazardous',
    title: 'H₂S Corrosion Mitigation',
    frontPrompt: 'How does hydrogen sulphide (H₂S) damage electrical equipment in HK STWs, and what materials prevent it?',
    backAnswer:
      'H₂S reacts rapidly with bare copper, silver contacts, and unprotected PCB traces, forming conductive copper/silver sulphide Whiskers that cause relay failures and VFD faults. Mitigation: 316L stainless steel or GRP enclosures, tinned busbars, conformal-coated PCBs, and activated-carbon HVAC filtration.',
    keyFormulaOrRule: '316L SS / GRP + Tinned Cu + Conformal Coating + Carbon Filter',
    hkStandard: 'DSD E&M Spec · IEC 60721-3-3 (3C2/3C3)',
  },
  {
    id: 'fc-22',
    category: 'protection',
    title: 'TN-S Earth Fault Loop Impedance',
    frontPrompt: 'Write the TN-S earth fault loop impedance formula and explain what must be verified during WR1/WR2 testing.',
    backAnswer:
      'Zs = Ze + (R1 + R2), where Ze is the external impedance back to the transformer neutral-earth bond, R1 is the phase conductor resistance, and R2 is the CPC/earth conductor resistance. Measured Zs (corrected for conductor operating temperature) must not exceed the CoP maximum so the breaker trips within ADS time.',
    keyFormulaOrRule: 'Zs = Ze + (R1 + R2) ≤ U0 / Ia',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11 & Table 11(1)',
    diagramId: 'tns-fault-loop',
  },
  {
    id: 'fc-23',
    category: 'protection',
    title: 'ADS Disconnection Times (TN-S)',
    frontPrompt: 'Under EMSD CoP Cap. 406E for a 220V/380V TN-S system, what are the maximum ADS disconnection times?',
    backAnswer:
      '0.4 s for final circuits ≤ 32 A (and socket outlets ≤ 63 A) to reduce shock risk on handheld/portable gear. 5 s for distribution circuits and fixed heavy equipment > 32 A (such as pump/blower sub-mains). (In TT systems: 0.2 s and 1 s respectively.)',
    keyFormulaOrRule: 'TN-S: 0.4 s (≤32A final) · 5 s (distribution/fixed)',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11B',
  },
  {
    id: 'fc-24',
    category: 'protection',
    title: 'RCD Time & Current Grading',
    frontPrompt: 'How do you achieve discrimination between an upstream sub-main RCD and a downstream 30 mA maintenance socket RCD?',
    backAnswer:
      'Install a Type S (selective / time-delayed) RCD upstream rated at least 3× the downstream residual current (typically 100 mA or 300 mA Type S). During an earth fault on the socket, the 30 mA instantaneous RCD clears in <40 ms before the upstream S-type trips.',
    keyFormulaOrRule: 'Upstream IΔn ≥ 3 × Downstream IΔn + Time Delay (S-type)',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11J',
    diagramId: 'rcd-selectivity',
  },
];
