import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSchemaRequest, voiceSchemaResponse } from '../../api/types/VoiceSchema';

export const VoiceSchema: core.serialization.Schema<VoiceSchema.Raw, ElevenLabs.VoiceSchema> =
  voiceSchemaResponse;

export declare namespace VoiceSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
