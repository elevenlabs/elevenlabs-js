import * as core from '../../core';

export const SessionStartedConfigTimestampsGranularity = {
  None: 'none',
  Word: 'word',
  Character: 'character',
} as const;

export type SessionStartedConfigTimestampsGranularity =
  (typeof SessionStartedConfigTimestampsGranularity)[keyof typeof SessionStartedConfigTimestampsGranularity];

export const sessionStartedConfigTimestampsGranularity: core.serialization.Schema<
  any,
  SessionStartedConfigTimestampsGranularity
> = core.serialization.enum_(['none', 'word', 'character']);
