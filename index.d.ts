export interface ReferenceFrameMeta {
  width: number;
  height: number;
  format: "png" | "jpg" | "jpeg" | "webp" | string;
  sizeMb: number;
}

export interface ShotInput {
  id?: string;
  title?: string;
  model:
    | "minimax-h3-standard"
    | "magi-2"
    | "veo3.1-fast"
    | "kling-v4"
    | "seedance-2.5"
    | "wan3.0-video"
    | "muse-video-ext"
    | string;
  scene: "text-to-video" | "image-to-video" | "first-last-frame" | "omni-reference" | string;
  duration: number;
  resolution?: string;
  aspectRatio?: string;
  prompt: string;
  startFrame?: ReferenceFrameMeta;
  endFrame?: ReferenceFrameMeta;
  audio?: boolean;
}

export interface ShotPlanInput {
  projectName?: string;
  budgetCredits?: number | null;
  requireWatermarkFree?: boolean;
  shots: ShotInput[];
}

export interface PlanTier {
  readonly id: string;
  readonly label: string;
  readonly billing: "free" | "one-time" | "month" | "year";
  readonly usd: number;
  readonly credits: number;
  readonly cloudEligible: boolean;
  readonly watermarkFree: boolean;
  readonly storageDays: number;
  readonly concurrency: number;
}

export interface EvaluatedShot {
  id: string;
  title: string;
  model: string;
  modelLabel: string;
  tier: "standard" | "cloud";
  freeCreditEligible: boolean;
  scene: string;
  duration: number;
  resolution: string;
  aspectRatio: string;
  prompt: string;
  credits: number;
  includesAudio: boolean;
  startFrame: (ReferenceFrameMeta & { shortEdge: number }) | null;
  endFrame: (ReferenceFrameMeta & { shortEdge: number }) | null;
}

export interface PlanEvaluation {
  valid: boolean;
  errors: string[];
  warnings: string[];
  projectName?: string;
  disclaimer?: string;
  summary: {
    totalShots: number;
    totalSeconds: number;
    standardCredits: number;
    cloudCredits: number;
    totalCredits: number;
    budgetCredits: number | null;
    remainingCredits: number | null;
    budgetStatus: "no-budget-set" | "within-budget" | "exact-budget" | "over-budget";
    fitsWelcome100: boolean;
    requiresPurchasedCredits: boolean;
    recommendedPlan: PlanTier;
  } | null;
  shots: EvaluatedShot[];
}

export interface PlanComparison {
  valid: boolean;
  errors: string[];
  deltaOrder?: "planA - planB";
  planA?: PlanEvaluation;
  planB?: PlanEvaluation;
  comparison: {
    verdict: "tie" | "plan-a-cheaper" | "plan-b-cheaper";
    isTie: boolean;
    creditsDelta: number;
    secondsDelta: number;
    shotsDelta: number;
    cloudCreditsDelta: number;
  } | null;
}

export declare const TOOL_VERSION: string;
export declare const PRODUCT_URL: string;
export declare const PRICING_URL: string;
export declare const WHOLESALE_MICROS_PER_CREDIT: number;
export declare const MIN_FRAME_SHORT_EDGE_PX: number;
export declare const MAX_FRAME_SIZE_MB: number;
export declare const MAX_ASPECT_DIFF_RATIO: number;
export declare const ALLOWED_IMAGE_FORMATS: readonly string[];
export declare const ALLOWED_ASPECT_RATIOS: readonly string[];
export declare const MODELS: Record<string, unknown>;
export declare const PLANS: readonly PlanTier[];

export declare function quoteShotCredits(params: {
  model: string;
  scene: string;
  duration: number;
  resolution?: string;
}): number | null;

export declare function validateReferenceFrame(
  frame: unknown,
  label: string,
): { valid: boolean; errors: string[]; shortEdge: number | null; aspectRatio: number | null };

export declare function validateShot(
  shot: unknown,
  index?: number,
): { valid: boolean; errors: string[]; warnings: string[]; normalized: EvaluatedShot | null };

export declare function recommendPlan(params: {
  totalCredits: number;
  cloudCredits: number;
  requireWatermarkFree?: boolean;
}): PlanTier;

export declare function evaluateShotPlan(input: ShotPlanInput): PlanEvaluation;
export declare function compareShotPlans(planA: ShotPlanInput, planB: ShotPlanInput): PlanComparison;
export declare function formatPlanCsv(evaluation: PlanEvaluation): string;
export declare function formatComparisonCsv(result: PlanComparison): string;
export declare function formatPlanMarkdown(evaluation: PlanEvaluation): string;
