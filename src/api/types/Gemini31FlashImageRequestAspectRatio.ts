import * as core from '../../core';

export const Gemini31FlashImageRequestAspectRatio = {
  Auto: 'auto',
  One1: '1:1',
  Two3: '2:3',
  Three2: '3:2',
  Three4: '3:4',
  Four3: '4:3',
  Four5: '4:5',
  Five4: '5:4',
  Nine16: '9:16',
  Sixteen9: '16:9',
  TwentyOne9: '21:9',
  One4: '1:4',
  Four1: '4:1',
  One8: '1:8',
  Eight1: '8:1',
} as const;

export type Gemini31FlashImageRequestAspectRatio =
  (typeof Gemini31FlashImageRequestAspectRatio)[keyof typeof Gemini31FlashImageRequestAspectRatio];

export const gemini31FlashImageRequestAspectRatio: core.serialization.Schema<
  any,
  Gemini31FlashImageRequestAspectRatio
> = core.serialization.enum_([
  'auto',
  '1:1',
  '2:3',
  '3:2',
  '3:4',
  '4:3',
  '4:5',
  '5:4',
  '9:16',
  '16:9',
  '21:9',
  '1:4',
  '4:1',
  '1:8',
  '8:1',
]);
