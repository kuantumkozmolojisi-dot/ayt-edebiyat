export type AdvancedExperimentId =
  | "coaster" | "orbit" | "torque" | "buoyancy" | "hydraulic" | "gas" | "thermo"
  | "interference" | "doppler" | "optics" | "electrostatics" | "circuit"
  | "capacitor" | "magnetism" | "induction";
export type AdvancedParameterValue = number | string;
export type AdvancedParameters = Record<string, AdvancedParameterValue>;
export interface AdvancedParameter {
  key: string; label: string; unit: string; min?: number; max?: number; step?: number;
  scale?: number; type?: "range" | "select";
  options?: Array<{ value: string; label: string }>;
}
export interface AdvancedExperiment {
  id: AdvancedExperimentId; title: string; group: string; subtitle: string;
  description: string; formula: string; graphTitle: string; graphX: string; graphY: string;
  duration: number; mission: string; defaults: AdvancedParameters; parameters: AdvancedParameter[];
}
export interface AdvancedMetric { label: string; value: number; unit: string; note: string; }
export interface AdvancedGraphPoint { x: number; y: number; }
export interface AdvancedExperimentResult {
  metrics: AdvancedMetric[]; primary: number; status: string; note: string;
  scene: Record<string, number | boolean | string>; graph: AdvancedGraphPoint[];
  graphTitle: string; graphX: string; graphY: string; formula: string;
  description: string; mission: string; duration: number; experimentTitle: string;
}
export const ADVANCED_EXPERIMENTS: AdvancedExperiment[];
export function getAdvancedExperiment(id: AdvancedExperimentId): AdvancedExperiment;
export function calculateAdvancedExperiment(id: AdvancedExperimentId, params: AdvancedParameters, time?: number): AdvancedExperimentResult;
export function isAdvancedMissionComplete(id: AdvancedExperimentId, params: AdvancedParameters, result: AdvancedExperimentResult): boolean;
