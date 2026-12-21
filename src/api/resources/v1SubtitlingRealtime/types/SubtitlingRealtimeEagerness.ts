import * as core from '../../../../core';

export const SubtitlingRealtimeEagerness = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type SubtitlingRealtimeEagerness =
  (typeof SubtitlingRealtimeEagerness)[keyof typeof SubtitlingRealtimeEagerness];

export const subtitlingRealtimeEagerness: core.serialization.Schema<
  any,
  SubtitlingRealtimeEagerness
> = core.serialization.enum_(['low', 'medium', 'high']);
