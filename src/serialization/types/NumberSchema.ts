import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { numberSchemaRequest, numberSchemaResponse } from '../../api/types/NumberSchema';

export const NumberSchema: core.serialization.Schema<NumberSchema.Raw, ElevenLabs.NumberSchema> =
  numberSchemaResponse;

export declare namespace NumberSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
    enum?: number[] | null;
  }
}
