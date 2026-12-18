import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioSchemaRequest, audioSchemaResponse } from '../../api/types/AudioSchema';

export const AudioSchema: core.serialization.Schema<AudioSchema.Raw, ElevenLabs.AudioSchema> =
  audioSchemaResponse;

export declare namespace AudioSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
