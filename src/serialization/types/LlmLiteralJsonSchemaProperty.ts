import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmLiteralJsonSchemaPropertyRequest,
  llmLiteralJsonSchemaPropertyResponse,
} from '../../api/types/LlmLiteralJsonSchemaProperty';
import type { LlmLiteralJsonSchemaPropertyType } from './LlmLiteralJsonSchemaPropertyType';

export const LlmLiteralJsonSchemaProperty: core.serialization.Schema<
  LlmLiteralJsonSchemaProperty.Raw,
  ElevenLabs.LlmLiteralJsonSchemaProperty
> = llmLiteralJsonSchemaPropertyResponse;

export declare namespace LlmLiteralJsonSchemaProperty {
  export interface Raw {
    type: LlmLiteralJsonSchemaPropertyType.Raw;
    description: string;
    enum?: string[] | null;
  }
}
