export interface ScaffoldPlan { target: string; displayTarget?: string; files: [string, Buffer][]; }
export function functionSegments(namespace: string, name: string): string[];
export function middlewareSegments(name: string): string[];
export function planScaffold(root: string, segments: string[], files: [string, string][], projectRoot?: string): ScaffoldPlan;
export function writeScaffolds(plans: ScaffoldPlan[]): string[];
