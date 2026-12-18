import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { objectSchemaRequest, objectSchemaResponse } from '../../api/types/ObjectSchema';
import type { ContentSchema } from './ContentSchema';

export const ObjectSchema: core.serialization.Schema<ObjectSchema.Raw, ElevenLabs.ObjectSchema> =
  objectSchemaResponse;

export declare namespace ObjectSchema {
  export interface Raw {
    title?: string | null;
    description?: string | null;
    properties?: Record<string, ContentSchema.Raw> | null;
    required?: string[] | null;
  }
}
