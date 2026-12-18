import * as core from '../../core';

export const GptImage25SunburstRequestAspectRatio = {
  Auto: 'auto',
  One1: '1:1',
  Four5: '4:5',
  Five4: '5:4',
  Three4: '3:4',
  Four3: '4:3',
  Two3: '2:3',
  Three2: '3:2',
  One2: '1:2',
  Two1: '2:1',
  Nine16: '9:16',
  Sixteen9: '16:9',
  TwentyOne9: '21:9',
  One3: '1:3',
  Three1: '3:1',
} as const;

export type GptImage25SunburstRequestAspectRatio =
  (typeof GptImage25SunburstRequestAspectRatio)[keyof typeof GptImage25SunburstRequestAspectRatio];

export const gptImage25SunburstRequestAspectRatio: core.serialization.Schema<
  any,
  GptImage25SunburstRequestAspectRatio
> = core.serialization.enum_([
  'auto',
  '1:1',
  '4:5',
  '5:4',
  '3:4',
  '4:3',
  '2:3',
  '3:2',
  '1:2',
  '2:1',
  '9:16',
  '16:9',
  '21:9',
  '1:3',
  '3:1',
]);
