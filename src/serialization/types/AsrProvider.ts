import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { asrProvider } from '../../api/types/AsrProvider';

export const AsrProvider: core.serialization.Schema<AsrProvider.Raw, ElevenLabs.AsrProvider> =
  asrProvider;

export declare namespace AsrProvider {
  export type Raw =
    | 'elevenlabs'
    | 'scribe_realtime'
    | 'scribe_v2_turbo'
    | 'scribe_v3_live'
    | 'scribe_v3_live_medical';
}
