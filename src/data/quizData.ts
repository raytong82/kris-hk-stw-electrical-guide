import type { QuizQuestion } from '../types';

export const QUIZ_DATA: QuizQuestion[] = [
  /* ========================================================================
     12 PLAIN ENGLISH QUESTIONS (format: 'text')
     ======================================================================== */
  {
    id: 'q-txt-01',
    category: 'cop',
    format: 'text',
    difficulty: 'Core',
    prompt:
      'Under the Hong Kong Electricity (Wiring) Regulations (Cap. 406E), which certificate must a Registered Electrical Worker (REW) sign upon completing a new sewage pumping station electrical installation before it is energized?',
    options: [
      'Form WR2 (Periodic Test Certificate)',
      'Form WR1 (Work Completion Certificate)',
      'Form FSD 251 (Fire Services Certificate)',
      'Form BD 103 (Structural Certificate)',
    ],
    correctIndex: 1,
    explanation:
      'Form WR1 certifies that newly installed or altered fixed electrical work complies with Cap. 406E and is safe to energize. Form WR2 is used later for periodic inspection, testing, and certification.',
    hkStandard: 'Cap. 406E Reg. 19 (WR1) & Reg. 20 (WR2)',
  },
  {
    id: 'q-txt-02',
    category: 'cop',
    format: 'text',
    difficulty: 'Core',
    prompt:
      'An engineer must isolate, earth, and test an 11 kV vacuum circuit breaker inside a Hong Kong STW substation. Which minimum REW grade is legally required?',
    options: ['Grade A', 'Grade B', 'Grade C', 'Grade H'],
    correctIndex: 3,
    explanation:
      'In Hong Kong, Grade A (≤400 A), Grade B (≤2500 A), and Grade C (unlimited) cover Low Voltage (LV) only. Any work on High Voltage (HV > 1000 V AC / > 1500 V DC) such as 11 kV switchgear requires Grade H registration.',
    hkStandard: 'Electricity (Registration) Regulations Cap. 406D',
  },
  {
    id: 'q-txt-03',
    category: 'cop',
    format: 'text',
    difficulty: 'Applied',
    prompt:
      'Which minimum power factor must a Hong Kong STW generally maintain at the utility meter to comply with CLP Power / HK Electric Supply Rules and avoid reactive power surcharges?',
    options: [
      '0.75 lagging',
      '0.80 leading',
      '0.85 lagging (designed to 0.90–0.95 lagging)',
      '1.00 unity at all times (even during light night load)',
    ],
    correctIndex: 2,
    explanation:
      'Both CLP Power and HK Electric Supply Rules require PF ≥ 0.85 lagging. Designers typically target 0.90–0.95 lagging to leave margin while avoiding over-correction into a leading power factor during low sewage flow.',
    hkStandard: 'CLP / HKE Supply Rules',
  },
  {
    id: 'q-txt-04',
    category: 'power',
    format: 'text',
    difficulty: 'Core',
    prompt:
      'What is the nominal low-voltage supply provided by an 11 kV / LV step-down transformer at a Hong Kong sewage treatment works?',
    options: [
      '415 V / 240 V, 50 Hz',
      '380 V / 220 V, 50 Hz',
      '400 V / 230 V, 60 Hz',
      '480 V / 277 V, 60 Hz',
    ],
    correctIndex: 1,
    explanation:
      'Hong Kong operates on a nominal 380 V line-to-line / 220 V line-to-neutral, 3-phase 4-wire, 50 Hz supply system (tolerance ±6%).',
    hkStandard: 'EMSD CoP Cap. 406E · CLP / HKE Supply Rules',
  },
  {
    id: 'q-txt-05',
    category: 'protection',
    format: 'text',
    difficulty: 'Applied',
    prompt:
      'Under EMSD CoP (Cap. 406E) for a 220 V TN-S system, what are the maximum permitted Automatic Disconnection of Supply (ADS) times for a 20 A maintenance socket final circuit and a 160 A fixed pump sub-main respectively?',
    options: [
      '0.1 s and 0.4 s',
      '0.2 s and 1.0 s',
      '0.4 s and 5.0 s',
      '1.0 s and 10.0 s',
    ],
    correctIndex: 2,
    explanation:
      'In a TN-S system at 220 V U0, final circuits ≤32 A (and socket outlets ≤63 A) must disconnect within 0.4 s, while distribution circuits and fixed heavy equipment >32 A must disconnect within 5.0 s. (0.2 s / 1.0 s applies to TT systems.)',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11B',
  },
  {
    id: 'q-txt-06',
    category: 'motors',
    format: 'text',
    difficulty: 'Core',
    prompt:
      'Which IEC 60947-4-1 coordination type is typically specified by DSD / ArchSD EE GS for STW pump starters so that the contactor can be placed back into service immediately after a short-circuit fault is cleared?',
    options: [
      'Type 0 coordination',
      'Type 1 coordination',
      'Type 2 coordination',
      'Type 4 coordination',
    ],
    correctIndex: 2,
    explanation:
      'Type 2 coordination ensures no damage or permanent loss of starter usability after a short circuit (contacts may lightly weld only if easily separable without replacement). Type 1 permits damage to the contactor/overload relay as long as persons and enclosure remain safe.',
    hkStandard: 'ArchSD EE GS · IEC 60947-4-1',
  },
  {
    id: 'q-txt-07',
    category: 'hazardous',
    format: 'text',
    difficulty: 'Exam',
    prompt:
      'Methane (CH₄) is classified as Gas Group IIA, T1. Why do Hong Kong DSD specifications typically mandate Ex d IIB T3 equipment inside raw sewage wet wells?',
    options: [
      'Because methane changes to IIB when mixed with saltwater',
      'Because hydrogen sulphide (H₂S) can coexist and requires Group IIB and T3 (200°C limit)',
      'Because IEC 60079 banned IIA equipment in Asia after 2020',
      'Because IIB T3 guarantees IP68 immersion protection automatically',
    ],
    correctIndex: 1,
    explanation:
      'Raw sewage releases both CH₄ (IIA, T1 = 450°C) and toxic/flammable H₂S (IIB, T3 = 200°C). Selecting IIB T3 safely covers the more stringent gas group and lower auto-ignition temperature. Note that Ex rating does NOT replace IP rating — submersible pumps still need IP68.',
    hkStandard: 'IEC 60079-20-1 · DSD Hazardous Area Practice',
  },
  {
    id: 'q-txt-08',
    category: 'hazardous',
    format: 'text',
    difficulty: 'Applied',
    prompt:
      'Which combination of measures best protects electrical control panels and VFDs in a Hong Kong STW against hydrogen sulphide (H₂S) corrosion?',
    options: [
      'Unpainted mild steel enclosures and open louvre cooling',
      '316L SS or GRP enclosures, tinned copper busbars, conformal-coated PCBs, and activated-carbon HVAC filtration',
      'Leaving cabinet doors ajar to equalize humidity',
      'Bare silver-plated relays and PVC trunking',
    ],
    correctIndex: 1,
    explanation:
      'H₂S attacks bare copper and silver contacts rapidly, forming conductive sulphide films/whiskers. 316L stainless steel or GRP enclosures, tinned busbars, conformally coated electronics, and carbon-filtered positive-pressure HVAC prevent premature failure.',
    hkStandard: 'DSD E&M Specification · IEC 60721-3-3',
  },
  {
    id: 'q-txt-09',
    category: 'cop',
    format: 'text',
    difficulty: 'Core',
    prompt:
      'Which Ingress Protection (IP) rating is strictly required for a raw sewage submersible pump motor operating continuously under 8 m of liquid?',
    options: ['IP44', 'IP54', 'IP65', 'IP68'],
    correctIndex: 3,
    explanation:
      'IP68 guarantees complete dust protection (6) and continuous immersion under specified water depth/pressure (8). IP65/IP66 is suitable for hose-washdown screen rooms and outdoor panels, while IP54 is typical for clean indoor MCC rooms.',
    hkStandard: 'ArchSD EE GS · IEC 60529',
  },
  {
    id: 'q-txt-10',
    category: 'power',
    format: 'text',
    difficulty: 'Applied',
    prompt:
      'A Hong Kong pumping station peak wet-weather flow requires 3 pumps running simultaneously. To satisfy DSD N+1 redundancy for electrical reliability, how should the pumping plant be configured?',
    options: [
      '3 pumps fed from a single shared circuit breaker',
      '4 identical pumps (3 duty + 1 standby), each with its own independent starter and MCC feeder',
      '3 duty pumps plus 1 spare motor stored in the warehouse',
      '2 oversized pumps fed by 1 transformer',
    ],
    correctIndex: 1,
    explanation:
      'N+1 redundancy means installing 4 operational pumps (3 duty + 1 standby) with independent electrical feeders/starters so a single pump or VFD fault does not degrade peak storm pumping capacity.',
    hkStandard: 'DSD Sewerage Manual',
  },
  {
    id: 'q-txt-11',
    category: 'cop',
    format: 'text',
    difficulty: 'Applied',
    prompt:
      'Why are anti-condensation space heaters wired to switch ON automatically whenever a standby STW motor or outdoor switchboard heater circuit is de-energized?',
    options: [
      'To pre-warm the sewage inside the pump casing',
      'To reduce reactive power demand on CLP/HKE feeders',
      'To prevent moisture condensation in Hong Kong’s humid climate from degrading winding/insulator resistance',
      'To maintain the transformer oil above 90°C',
    ],
    correctIndex: 2,
    explanation:
      'Hong Kong’s coastal humidity routinely exceeds 85% RH. Idle motors and switchboards cool below dew point, causing moisture condensation that lowers insulation resistance (IR) and can trigger tracking or flashover during startup.',
    hkStandard: 'ArchSD EE GS · DSD Tropicalization Practice',
  },
  {
    id: 'q-txt-12',
    category: 'motors',
    format: 'text',
    difficulty: 'Exam',
    prompt:
      'Which STW process stage typically consumes the largest share (around 40–60%) of total electrical energy and benefits most from VFD closed-loop PID control?',
    options: [
      'Fine screening & grit removal',
      'Biological aeration blowers controlled by Dissolved Oxygen (DO) probes',
      'Primary sedimentation bridge scrapers',
      'SCADA operator workstations',
    ],
    correctIndex: 1,
    explanation:
      'Biological aeration blowers run continuously and typically represent 40–60% of plant electricity. Modulating blower speed with VFDs against real-time Dissolved Oxygen (DO) probes yields major energy savings (power varies roughly with the cube of speed).',
    hkStandard: 'EMSD Energy Efficiency Guidelines · DSD STW Operations',
  },

  /* ========================================================================
     12 DIAGRAM-BASED QUESTIONS (format: 'diagram') — uses all 12 DiagramIds
     ======================================================================== */
  {
    id: 'q-dia-01',
    category: 'power',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'Inspect the dual-transformer 380 V MSB interlock schematic shown. If Tx1 fails and must be isolated for maintenance, what is the CORRECT switching sequence to keep Bus A energized?',
    diagramId: 'sld-interlock',
    options: [
      'Close Bus-Coupler first, then open ACB-1',
      'Keep ACB-1 closed, open HV VCB-1, and force-override the Bus-Coupler',
      'Open ACB-1 (releases Castell/electrical interlock), verify Bus A dead, then close Bus-Coupler so Tx2 feeds both buses',
      'Start the biogas CHP directly onto Bus A while ACB-1 stays closed',
    ],
    correctIndex: 2,
    explanation:
      'Opening ACB-1 releases the 2-out-of-3 interlock key/signal so the Bus-Coupler can safely close without paralleling Tx1 and Tx2. Once closed, Tx2 feeds both Bus A and Bus B (load-shedding non-essential plant if storm peak exceeds Tx2 rating).',
    hkStandard: 'DSD / ArchSD EE GS · EMSD CoP Cap. 406E',
  },
  {
    id: 'q-dia-02',
    category: 'hazardous',
    format: 'diagram',
    difficulty: 'Exam',
    prompt:
      'In the sewage wet-well cross-section below, where MUST the intrinsically safe (Ex ia) Zener/galvanic barrier for the Zone 0/1 level transmitter be physically installed?',
    diagramId: 'wetwell-ex-zones',
    options: [
      'Submerged inside the Zone 0 wet-well sump next to the float switch',
      'Bolted directly to the wet-well bar screen inside Zone 1',
      'Inside the Safe (Non-Hazardous) Area marshalling/MCC panel with segregated blue Ex ia cable to the field',
      'Inside the roof exhaust fan ducting in Zone 2',
    ],
    correctIndex: 2,
    explanation:
      'An Ex ia barrier is associated apparatus that MUST be installed in the Safe Area (outside the hazardous zone) to clamp energy entering Zone 0/1 even under two simultaneous faults. Field wiring is typically segregated and marked with light-blue jacket/identification.',
    hkStandard: 'IEC 60079-11 & IEC 60079-14',
  },
  {
    id: 'q-dia-03',
    category: 'cop',
    format: 'diagram',
    difficulty: 'Core',
    prompt:
      'Review the Hong Kong 380 V / 220 V 3-phase 4-wire conductor diagram. Which conductor assignment complies with current EMSD CoP (Cap. 406E)?',
    diagramId: 'hk-cable-colors',
    options: [
      'L1 Red · L2 Yellow · L3 Blue · N Black · PE Green',
      'L1 Brown · L2 Black · L3 Grey · N Blue · PE Green/Yellow',
      'L1 Black · L2 Red · L3 Blue · N White · PE Green',
      'L1 Brown · L2 Grey · L3 Black · N Green · PE Blue',
    ],
    correctIndex: 1,
    explanation:
      'Current Hong Kong fixed wiring color code (aligned with BS 7671 / IEC) specifies L1 = Brown, L2 = Black, L3 = Grey, Neutral = Blue, and Protective Earth = Green/Yellow striped.',
    hkStandard: 'EMSD CoP Cap. 406E — Code 13A',
  },
  {
    id: 'q-dia-04',
    category: 'motors',
    format: 'diagram',
    difficulty: 'Exam',
    prompt:
      'In the aeration blower VFD + PFC schematic, why is a 7% (189 Hz) detuned reactor placed in series with the PFC capacitor bank?',
    diagramId: 'vfd-harmonics',
    options: [
      'To step down voltage from 380 V to 220 V for the capacitors',
      'To shift the parallel resonance frequency below the 5th harmonic (250 Hz), preventing harmonic current amplification and capacitor failure',
      'To allow the capacitor bank to act as a standby battery during blackouts',
      'To double the motor shaft speed above 50 Hz',
    ],
    correctIndex: 1,
    explanation:
      'A 7% detuning reactor shifts the LC resonant frequency down to ≈189 Hz — safely below the dominant 250 Hz (5th) and 350 Hz (7th) VFD harmonic currents. Combined with an Active Harmonic Filter (AHF), this keeps TDD/THD within CLP/HKE limits.',
    hkStandard: 'CLP / HKE Supply Rules · IEEE 519 ref.',
  },
  {
    id: 'q-dia-05',
    category: 'protection',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'Using the TN-S earth fault loop schematic, what is the total earth fault loop impedance (Zs) if Ze = 0.25 Ω, R1 = 0.30 Ω, and R2 = 0.45 Ω (ignore temp factor for this check)?',
    diagramId: 'tns-fault-loop',
    options: ['0.55 Ω', '0.75 Ω', '1.00 Ω', '1.45 Ω'],
    correctIndex: 2,
    explanation:
      'In a TN-S system, Zs = Ze + (R1 + R2) = 0.25 + 0.30 + 0.45 = 1.00 Ω. During WR1/WR2 verification, engineers also apply a conductor temperature correction factor so hot-fault Zs stays below the CoP limit for 0.4 s or 5 s ADS disconnection.',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11',
  },
  {
    id: 'q-dia-06',
    category: 'power',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'Examine the Mains vs. Standby Diesel Generator ATS diagram. Why does the specification require a 4-pole open-transition (break-before-make) switch?',
    diagramId: 'ats-transfer',
    options: [
      'To synchronize the diesel generator seamlessly with CLP/HKE mains forever',
      'To switch L1, L2, L3 and Neutral cleanly, preventing back-energization of utility lines and avoiding parallel N-E earth loops',
      'To reduce the size of the starter battery',
      'To step up the generator frequency from 50 Hz to 60 Hz',
    ],
    correctIndex: 1,
    explanation:
      'Open-transition (break-before-make) guarantees the generator can never back-feed a dead utility line. Switching the 4th pole (Neutral) avoids conflicting neutral-to-earth bonds between the substation transformer and the standby generator.',
    hkStandard: 'EMSD CoP Cap. 406E · Code 11 & 16',
  },
  {
    id: 'q-dia-07',
    category: 'motors',
    format: 'diagram',
    difficulty: 'Core',
    prompt:
      'In the IP68 submersible sewage pump diagram, which protective sensor detects water/sewage breaching the lower mechanical seal BEFORE liquid floods the stator windings?',
    diagramId: 'submersible-pump-protection',
    options: [
      'Stator PTC thermistor',
      'Oil-chamber moisture / seal leakage probe',
      'Buchholz gas relay',
      'Bearing vibration accelerometer only',
    ],
    correctIndex: 1,
    explanation:
      'The moisture/leakage electrode sits inside the seal oil chamber (between the lower mechanical seal and the motor housing). When sewage ingress raises conductivity/water level, the leakage relay alarms or trips the pump before catastrophic winding failure.',
    hkStandard: 'DSD E&M Specification — Submersible Sewage Pumps',
  },
  {
    id: 'q-dia-08',
    category: 'motors',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'Look at the MCC internal separation schematic. What specific design feature upgrades this panel from Form 3b to Form 4b (preferred by DSD / ArchSD)?',
    diagramId: 'mcc-form4b',
    options: [
      'Painting the cabinet doors marine blue',
      'Enclosing outgoing cable terminals for each functional unit in their own separate, shrouded compartments',
      'Mounting all VFDs externally on the wall',
      'Eliminating the main copper busbar',
    ],
    correctIndex: 1,
    explanation:
      'Form 3b separates busbars from functional units and units from each other, but shares the terminal compartment. Form 4b goes further by placing each feeder’s outgoing cable terminals in an individual separated compartment for safe live-busbar cabling.',
    hkStandard: 'ArchSD EE GS · IEC 61439-2 Form 4b',
  },
  {
    id: 'q-dia-09',
    category: 'power',
    format: 'diagram',
    difficulty: 'Exam',
    prompt:
      'Inspect the Biogas CHP parallel tie-in diagram. Which relay prevents the CHP generator from feeding backward into the utility 11 kV grid during a CLP/HKE mains outage?',
    diagramId: 'biogas-chp-sync',
    options: [
      'Loss-of-Mains relay (RoCoF 81R / Vector Shift 78)',
      'Under-temperature thermostat',
      'Buchholz pressure relay',
      'Liquid-level float switch',
    ],
    correctIndex: 0,
    explanation:
      'RoCoF (ANSI 81R) and Vector Shift (ANSI 78) detect sudden frequency rate-of-change or phase jumps when the utility grid disconnects, tripping the CHP tie breaker immediately to stop unintended islanding.',
    hkStandard: 'CLP / HKE Embedded Generation Rules',
  },
  {
    id: 'q-dia-10',
    category: 'protection',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'Study the RCD selectivity diagram. If a portable sump-cleaning tool has a 45 mA earth fault at Socket 1, what SHOULD happen in a properly graded HK STW distribution board?',
    diagramId: 'rcd-selectivity',
    options: [
      'The upstream 300 mA S-type RCD trips immediately, shutting down the whole plant sub-board',
      'Neither RCD trips because 45 mA is below 300 mA',
      'Only the downstream 30 mA instantaneous RCD trips (≤40 ms at 5×IΔn), leaving adjacent circuits powered',
      'Both RCDs trip simultaneously every time',
    ],
    correctIndex: 2,
    explanation:
      'Both current grading (upstream ≥ 3× downstream: 300 mA vs 30 mA) and time selectivity (S-type intentional delay) ensure only the faulty 30 mA socket circuit trips, maintaining continuity on lighting and monitoring feeders.',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11J',
  },
  {
    id: 'q-dia-11',
    category: 'motors',
    format: 'diagram',
    difficulty: 'Core',
    prompt:
      'Based on the motor starting current curves shown, which curve represents a VFD-driven aeration blower compliant with strict CLP/HKE voltage-dip and inrush limits?',
    diagramId: 'motor-starting-curves',
    options: [
      'Curve A (peak 6.5×–8× FLA)',
      'Curve B (step drop at 80% speed, ~2.8× FLA)',
      'Curve C (current-limit ramp, ~3.2× FLA)',
      'Curve D (smooth controlled ramp, ~1.0×–1.5× FLA)',
    ],
    correctIndex: 3,
    explanation:
      'Curve D (VFD) keeps starting current near full-load amps (1.0–1.5× FLA) with high smooth torque from zero speed, avoiding voltage dips on the STW busbar and cutting energy usage during partial flow.',
    hkStandard: 'CLP / HKE Supply Rules (Starting Current Limits)',
  },
  {
    id: 'q-dia-12',
    category: 'protection',
    format: 'diagram',
    difficulty: 'Applied',
    prompt:
      'In the essential control & protection power schematic, why is a manual wrap-around maintenance bypass switch provided across the Online Double-Conversion UPS?',
    diagramId: 'scada-ups-dc',
    options: [
      'To permanently run SCADA directly off the 11 kV feeder',
      'To allow safe isolation, battery replacement, or servicing of the UPS unit with ZERO power interruption to the PLC/SCADA rack',
      'To charge the 110 V DC HV tripping battery bank from the UPS output',
      'To boost UPS output from 220 V to 380 V',
    ],
    correctIndex: 1,
    explanation:
      'A make-before-break wrap-around maintenance bypass temporarily feeds SCADA/PLC directly from conditioned mains while the UPS module is safely isolated for servicing or battery replacement. The 110 V DC tripping bank remains completely independent.',
    hkStandard: 'ArchSD EE GS · EMSD CoP',
  },

  /* ========================================================================
     8 MISSING-PIECE DIAGRAM QUESTIONS (format: 'missing-piece')
     Each choice renders a crisp IEC-style SVG electrical symbol + text
     ======================================================================== */
  {
    id: 'q-mp-01',
    category: 'hazardous',
    format: 'missing-piece',
    difficulty: 'Applied',
    prompt:
      'Which electrical device belongs in the missing [ ? ] slot inside the Safe Area to keep the Zone 0/1 wet-well level transmitter intrinsically safe?',
    diagramId: 'mp-ex-barrier',
    diagramResolvedLabel: 'Ex ia BARRIER',
    options: [
      'Ex ia Galvanic Isolator / Zener Barrier',
      '3-Pole Magnetic Contactor (KM)',
      'Standard Cartridge Fuse',
      'Power Factor Correction Capacitor',
    ],
    optionSymbols: ['sym-ex-barrier', 'sym-contactor', 'sym-fuse', 'sym-capacitor'],
    correctIndex: 0,
    explanation:
      'An Ex ia galvanic isolator or Zener barrier mounted in the Safe Area clamps both voltage and current entering Zone 0/1 so no spark or hot surface can ignite CH₄/H₂S even under two simultaneous faults.',
    hkStandard: 'IEC 60079-11 & IEC 60079-14',
  },
  {
    id: 'q-mp-02',
    category: 'power',
    format: 'missing-piece',
    difficulty: 'Applied',
    prompt:
      'Select the missing electrical component [ ? ] required between LV Bus A and LV Bus B to transfer load during a Tx1 outage WITHOUT paralleling both transformers:',
    diagramId: 'mp-bus-coupler',
    diagramResolvedLabel: 'BUS-COUPLER (N/O)',
    options: [
      'Direct Solid Copper Link',
      'N/O Bus-Coupler (2-of-3 Castell Interlock)',
      '30 mA Instantaneous RCD',
      'Type 1+2 Surge Protection Device (SPD)',
    ],
    optionSymbols: ['sym-solid-link', 'sym-bus-coupler', 'sym-rcd-30ma', 'sym-spd'],
    correctIndex: 1,
    explanation:
      'A normally-open (N/O) Bus-Coupler with a 2-out-of-3 Castell mechanical/electrical interlock keeps Tx1 and Tx2 isolated during normal service so prospective fault current stays within the MSB’s 50 kA rating.',
    hkStandard: 'DSD / ArchSD EE GS · EMSD CoP Cap. 406E',
  },
  {
    id: 'q-mp-03',
    category: 'motors',
    format: 'missing-piece',
    difficulty: 'Exam',
    prompt:
      'In this VFD-loaded 380 V MSB schematic, which missing component [ ? ] must be connected in series above the PFC capacitor bank to prevent 5th harmonic (250 Hz) resonance?',
    diagramId: 'mp-detuned-reactor',
    diagramResolvedLabel: '7% DETUNED REACTOR',
    options: [
      'Standard Cartridge Fuse Only',
      'Step-Down Control Transformer (TX)',
      '7% Detuned Series Reactor (189 Hz)',
      'Thermal Overload Relay (O/L)',
    ],
    optionSymbols: ['sym-fuse', 'sym-transformer', 'sym-reactor', 'sym-overload'],
    correctIndex: 2,
    explanation:
      'Adding a 7% series detuning reactor shifts the capacitor bank resonant frequency down to ≈189 Hz — safely below the dominant 250 Hz (5th) and 350 Hz (7th) VFD harmonic currents generated by aeration blowers.',
    hkStandard: 'CLP / HKE Supply Rules · IEEE 519 ref.',
  },
  {
    id: 'q-mp-04',
    category: 'power',
    format: 'missing-piece',
    difficulty: 'Applied',
    prompt:
      'Which missing changeover component [ ? ] complies with EMSD CoP when switching the Essential Bus between utility mains and an independently earthed standby diesel generator?',
    diagramId: 'mp-ats-4pole',
    diagramResolvedLabel: '4-POLE BBM ATS',
    options: [
      '3-Pole Non-Interlocked Changeover Switch',
      'Single-Pole Isolator Blade',
      'Direct Solid Copper Bus Link',
      '4-Pole Open-Transition (BBM) ATS',
    ],
    optionSymbols: ['sym-switch-3p', 'sym-isolator-1p', 'sym-solid-link', 'sym-ats-4p'],
    correctIndex: 3,
    explanation:
      'A 4-pole open-transition (break-before-make) ATS switches L1, L2, L3 and Neutral cleanly, preventing dangerous utility back-feed and eliminating conflicting parallel neutral-to-earth circulating currents.',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11 & 16',
  },
  {
    id: 'q-mp-05',
    category: 'power',
    format: 'missing-piece',
    difficulty: 'Exam',
    prompt:
      'Select the missing protective relay [ ? ] required to trip the Biogas CHP TIE CB immediately when CLP/HKE 11 kV mains fail:',
    diagramId: 'mp-chp-lom',
    diagramResolvedLabel: 'LoM RELAY (81R/78)',
    options: [
      'Loss-of-Mains Relay (RoCoF 81R / Vector Shift 78)',
      'Sump Liquid-Level Float Switch',
      'Anti-Condensation Space Heater',
      '30 mA Instantaneous Socket RCD',
    ],
    optionSymbols: ['sym-lom-relay', 'sym-float-switch', 'sym-heater', 'sym-rcd-30ma'],
    correctIndex: 0,
    explanation:
      'Loss-of-Mains (LoM) protection using RoCoF (ANSI 81R) and Vector Shift (ANSI 78) detects grid loss immediately and trips the CHP tie breaker to prevent unintended islanding and utility back-energization.',
    hkStandard: 'CLP / HKE Embedded Generation Rules',
  },
  {
    id: 'q-mp-06',
    category: 'motors',
    format: 'missing-piece',
    difficulty: 'Core',
    prompt:
      'Which missing sensor [ ? ] belongs inside the IP68 submersible sewage pump oil seal chamber to detect sewage ingress before it floods the stator windings?',
    diagramId: 'mp-pump-seal',
    diagramResolvedLabel: 'SEAL MOISTURE PROBE',
    options: [
      'Ring-Core Current Transformer (CT)',
      'Oil-Chamber Moisture / Seal Leakage Probe',
      'Anti-Condensation Strip Heater',
      'Surge Protection Device (SPD)',
    ],
    optionSymbols: ['sym-ct', 'sym-moisture-probe', 'sym-heater', 'sym-spd'],
    correctIndex: 1,
    explanation:
      'The conductivity/moisture probe mounted inside the seal oil chamber triggers an alarm or trip relay as soon as the lower mechanical seal leaks, protecting the stator windings from catastrophic water damage.',
    hkStandard: 'DSD E&M Specification — Submersible Pumps',
  },
  {
    id: 'q-mp-07',
    category: 'protection',
    format: 'missing-piece',
    difficulty: 'Applied',
    prompt:
      'Which upstream residual current device [ ? ] provides proper current AND time selectivity above the downstream 30 mA maintenance socket RCD?',
    diagramId: 'mp-rcd-upstream',
    diagramResolvedLabel: '300mA TYPE S RCD',
    options: [
      '30 mA Instantaneous RCD (same rating)',
      'Standard Cartridge Fuse Only',
      '300 mA Type S (Time-Delayed) RCD',
      'Direct Solid Copper Bus Link',
    ],
    optionSymbols: ['sym-rcd-30ma', 'sym-fuse', 'sym-rcd-s-type', 'sym-solid-link'],
    correctIndex: 2,
    explanation:
      'Installing a 300 mA Type S (selective, time-delayed) RCD upstream gives ≥ 3× current grading and deliberate delay so only the faulty 30 mA socket circuit trips while lighting and UV telemetry stay energized.',
    hkStandard: 'EMSD CoP Cap. 406E — Code 11J',
  },
  {
    id: 'q-mp-08',
    category: 'protection',
    format: 'missing-piece',
    difficulty: 'Applied',
    prompt:
      'Which missing auxiliary power source [ ? ] must feed the 11 kV VCB shunt trip coil and numerical protection relays so faults can still be cleared during a total AC blackout?',
    diagramId: 'mp-hv-trip-dc',
    diagramResolvedLabel: '110V DC BATTERY BANK',
    options: [
      '220 V AC Wall Socket Circuit',
      'Step-Down Control Transformer (TX)',
      'Power Factor Correction Capacitor',
      'Independent 110 V DC Battery & Charger',
    ],
    optionSymbols: ['sym-ac-socket', 'sym-transformer', 'sym-capacitor', 'sym-dc-battery'],
    correctIndex: 3,
    explanation:
      'An independent floating 110 V DC battery bank and charger ensure HV protection relays and VCB shunt trip coils always have reliable clearing energy even when 11 kV/380 V AC collapses during a major fault.',
    hkStandard: 'ArchSD EE GS · IEC 62271-200',
  },
];

