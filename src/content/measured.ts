export interface Measurement {
  label: string;
  note: string;
  before: number;
  after: number;
  beforeText: string;
  afterText: string;
}

export const highlights: readonly Measurement[] = [
  {
    label: 'Autosave, p95',
    note: 'FrameRush',
    before: 1780,
    after: 195,
    beforeText: '1.78 s',
    afterText: '~195 ms',
  },
  {
    label: 'Gateway, p95',
    note: 'FrameRush',
    before: 224,
    after: 34,
    beforeText: '224 ms',
    afterText: '34 ms',
  },
  {
    label: 'MongoDB queries in a contest',
    note: 'FrameRush',
    before: 2916,
    after: 302,
    beforeText: '2,916',
    afterText: '302',
  },
  {
    label: 'Valid learning plans',
    note: 'CareerPath',
    before: 0,
    after: 24,
    beforeText: '0 of 8, one prompt',
    afterText: '24 of 24, agent',
  },
];
