export declare const OPEN_DATA_BASE: string;
export declare const MCP_ENDPOINT: string;
export declare const DATASET_FILES: Readonly<Record<string, string>>;
export declare function calculateAtoMls2026_27(
  incomeAud: number,
  opts?: { family?: boolean; dependentChildren?: number }
): { mlsIncomeAud: number; atoTier: 'Base' | 'Tier 1' | 'Tier 2' | 'Tier 3'; mlsRate: number; annualMlsTaxAud: number };
export declare function fetchAusHealthDataset<T = unknown>(datasetId?: string): Promise<T>;
