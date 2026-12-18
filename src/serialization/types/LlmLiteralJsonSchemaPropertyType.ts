import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmLiteralJsonSchemaPropertyTypeRequest,
  llmLiteralJsonSchemaPropertyTypeResponse,
} from '../../api/types/LlmLiteralJsonSchemaPropertyType';
import type { Type12 } from './Type12';

export const LlmLiteralJsonSchemaPropertyType: core.serialization.Schema<
  LlmLiteralJsonSchemaPropertyType.Raw,
  ElevenLabs.LlmLiteralJsonSchemaPropertyType
> = llmLiteralJsonSchemaPropertyTypeResponse;

export declare namespace LlmLiteralJsonSchemaPropertyType {
  export type Raw = Type12.Raw | string[];
}
