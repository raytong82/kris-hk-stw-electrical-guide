export type SchematicMode = 'normal' | 'mains_failure' | 'tx1_outage';

export type MainTab = 'schematics' | 'flashcards' | 'quiz' | 'wrong-bank';

export type SchematicSubTab = 'sld' | 'process' | 'hazardous';

export type CategoryId = 'power' | 'motors' | 'cop' | 'hazardous' | 'protection';

export type DiagramId =
  | 'sld-interlock'
  | 'wetwell-ex-zones'
  | 'hk-cable-colors'
  | 'vfd-harmonics'
  | 'tns-fault-loop'
  | 'ats-transfer'
  | 'submersible-pump-protection'
  | 'mcc-form4b'
  | 'biogas-chp-sync'
  | 'rcd-selectivity'
  | 'motor-starting-curves'
  | 'scada-ups-dc'
  | 'mp-ex-barrier'
  | 'mp-bus-coupler'
  | 'mp-detuned-reactor'
  | 'mp-ats-4pole'
  | 'mp-chp-lom'
  | 'mp-pump-seal'
  | 'mp-rcd-upstream'
  | 'mp-hv-trip-dc';

export type OptionSymbolId =
  | 'sym-ex-barrier'
  | 'sym-contactor'
  | 'sym-fuse'
  | 'sym-capacitor'
  | 'sym-bus-coupler'
  | 'sym-solid-link'
  | 'sym-rcd-30ma'
  | 'sym-rcd-s-type'
  | 'sym-spd'
  | 'sym-reactor'
  | 'sym-transformer'
  | 'sym-overload'
  | 'sym-ats-4p'
  | 'sym-switch-3p'
  | 'sym-isolator-1p'
  | 'sym-lom-relay'
  | 'sym-float-switch'
  | 'sym-heater'
  | 'sym-moisture-probe'
  | 'sym-ct'
  | 'sym-dc-battery'
  | 'sym-ac-socket';

export interface SldNode {
  id: string;
  label: string;
  shortLabel: string;
  voltage: string;
  category: CategoryId;
  role: string;
  typicalRating: string;
  hkGuidelines: string[];
  protectionAndInterlock: string[];
  designNotes: string[];
  commonPitfalls: string[];
}

export interface ModeBreakerState {
  status: 'CLOSED' | 'OPEN' | 'INTERLOCKED' | 'SYNC';
  energized: boolean;
  note: string;
}

export interface SldModeConfig {
  id: SchematicMode;
  label: string;
  badge: string;
  summary: string;
  breakers: Record<string, ModeBreakerState>;
  buses: {
    hvBusA: boolean;
    hvBusB: boolean;
    lvBusA: boolean;
    lvBusB: boolean;
    essentialBus: boolean;
    genFeeder: boolean;
    chpFeeder: boolean;
  };
}

export interface StwStage {
  id: string;
  order: number;
  name: string;
  shortName: string;
  processSummary: string;
  primaryLoads: string[];
  startingMethod: string;
  ipAndExRating: string;
  redundancy: string;
  corrosionProtection: string;
  typicalPower: string;
  hkReferences: string[];
  keyDiagramId?: DiagramId;
}

export interface ExZoneItem {
  id: string;
  zone: 'Zone 0' | 'Zone 1' | 'Zone 2' | 'Safe Area';
  label: string;
  locations: string[];
  gasGroupAndTemp: string;
  epl: string;
  permittedEquipment: string;
  hkNotes: string;
  colorToken: string;
}

export interface EarthingPoint {
  id: string;
  title: string;
  tag: string;
  summary: string;
  details: string[];
  hkStandard: string;
}

export interface Flashcard {
  id: string;
  category: CategoryId;
  title: string;
  frontPrompt: string;
  backAnswer: string;
  keyFormulaOrRule?: string;
  hkStandard: string;
  diagramId?: DiagramId;
}

export interface QuizQuestion {
  id: string;
  category: CategoryId;
  format: 'text' | 'diagram' | 'missing-piece';
  difficulty: 'Core' | 'Applied' | 'Exam';
  prompt: string;
  diagramId?: DiagramId;
  diagramResolvedLabel?: string;
  options: [string, string, string, string];
  optionSymbols?: [OptionSymbolId, OptionSymbolId, OptionSymbolId, OptionSymbolId];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hkStandard: string;
}

export interface WrongAnswerEntry {
  questionId: string;
  missCount: number;
  lastWrongIndex: number;
  lastMissedAt: string;
  resolved: boolean;
}

export interface QuizStats {
  totalAnswered: number;
  totalCorrect: number;
  sessionsCompleted: number;
}

export interface StudyState {
  wrongBank: Record<string, WrongAnswerEntry>;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  quizStats: QuizStats;
}

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; shortLabel: string; description: string }
> = {
  power: {
    label: 'Power Supply & SLD',
    shortLabel: 'Power & SLD',
    description: '11kV/380V distribution, interlocks, standby genset, biogas CHP, UPS & DC',
  },
  motors: {
    label: 'Motors, VFDs & MCC',
    shortLabel: 'Motors & MCC',
    description: 'Pump/blower starting, harmonics, PFC, Form 4b MCC & submersible protection',
  },
  cop: {
    label: 'HK CoP & Statutory',
    shortLabel: 'HK CoP',
    description: 'EMSD CoP Cap. 406E, WR1/WR2, REW grades, CLP/HKE rules & ArchSD EE GS',
  },
  hazardous: {
    label: 'Hazardous Areas (Ex)',
    shortLabel: 'Ex Areas',
    description: 'IEC 60079 Zone 0/1/2, CH₄/H₂S gas groups, Ex d/e/ia & H₂S corrosion',
  },
  protection: {
    label: 'Earthing & Protection',
    shortLabel: 'Protection',
    description: 'TN-S vs TT, cable color codes, ADS 0.4s/5s, RCD grading & fault loop Zs',
  },
};
