import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sessionStartedConfigTimestampsGranularity } from '../../api/types/SessionStartedConfigTimestampsGranularity';

export const SessionStartedConfigTimestampsGranularity: core.serialization.Schema<
  SessionStartedConfigTimestampsGranularity.Raw,
  ElevenLabs.SessionStartedConfigTimestampsGranularity
> = sessionStartedConfigTimestampsGranularity;

export declare namespace SessionStartedConfigTimestampsGranularity {
  export type Raw = 'none' | 'word' | 'character';
}
