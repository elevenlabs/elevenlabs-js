import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sessionStartedConfigModelId } from '../../api/types/SessionStartedConfigModelId';

export const SessionStartedConfigModelId: core.serialization.Schema<
  SessionStartedConfigModelId.Raw,
  ElevenLabs.SessionStartedConfigModelId
> = sessionStartedConfigModelId;

export declare namespace SessionStartedConfigModelId {
  export type Raw = 'scribe_v2_realtime' | 'scribe_v3_live';
}
