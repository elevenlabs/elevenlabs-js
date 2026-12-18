import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { stringSchemaRequest, stringSchemaResponse } from '../../api/types/StringSchema';

export const StringSchema: core.serialization.Schema<StringSchema.Raw, ElevenLabs.StringSchema> =
  stringSchemaResponse;

export declare namespace StringSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
    enum?: string[] | null;
  }
}
