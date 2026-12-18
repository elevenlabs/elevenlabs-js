import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageSchemaRequest, imageSchemaResponse } from '../../api/types/ImageSchema';

export const ImageSchema: core.serialization.Schema<ImageSchema.Raw, ElevenLabs.ImageSchema> =
  imageSchemaResponse;

export declare namespace ImageSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
