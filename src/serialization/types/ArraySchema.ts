import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { arraySchemaRequest, arraySchemaResponse } from '../../api/types/ArraySchema';
import type { ContentSchema } from './ContentSchema';

export const ArraySchema: core.serialization.Schema<ArraySchema.Raw, ElevenLabs.ArraySchema> =
  arraySchemaResponse;

export declare namespace ArraySchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
    items: ContentSchema.Raw;
  }
}
