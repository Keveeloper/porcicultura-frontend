// The backend returns stage types in English; show them with the client's terminology.
export const STAGE_LABELS: Record<string, string> = {
  'pre-nursery': 'Precebo',
  growing: 'Levante',
  finishing: 'Engorde',
};

export const stageLabel = (stage?: string | null) => (stage ? (STAGE_LABELS[stage] ?? stage) : '');
