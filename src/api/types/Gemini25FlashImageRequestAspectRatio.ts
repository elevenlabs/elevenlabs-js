import * as core from '../../core';

export const Gemini25FlashImageRequestAspectRatio = {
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
} as const;

export type Gemini25FlashImageRequestAspectRatio =
  (typeof Gemini25FlashImageRequestAspectRatio)[keyof typeof Gemini25FlashImageRequestAspectRatio];

export const gemini25FlashImageRequestAspectRatio: core.serialization.Schema<
  any,
  Gemini25FlashImageRequestAspectRatio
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
]);
