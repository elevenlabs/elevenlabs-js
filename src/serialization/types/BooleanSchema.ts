import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { booleanSchemaRequest, booleanSchemaResponse } from '../../api/types/BooleanSchema';

export const BooleanSchema: core.serialization.Schema<BooleanSchema.Raw, ElevenLabs.BooleanSchema> =
  booleanSchemaResponse;

export declare namespace BooleanSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
