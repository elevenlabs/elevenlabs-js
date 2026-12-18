import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoSchemaRequest, videoSchemaResponse } from '../../api/types/VideoSchema';

export const VideoSchema: core.serialization.Schema<VideoSchema.Raw, ElevenLabs.VideoSchema> =
  videoSchemaResponse;

export declare namespace VideoSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
