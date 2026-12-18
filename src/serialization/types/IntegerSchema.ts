import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { integerSchemaRequest, integerSchemaResponse } from '../../api/types/IntegerSchema';

export const IntegerSchema: core.serialization.Schema<IntegerSchema.Raw, ElevenLabs.IntegerSchema> =
  integerSchemaResponse;

export declare namespace IntegerSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
  }
}
