import * as core from '../../core';
import {
  LlmLiteralJsonSchemaPropertyType,
  llmLiteralJsonSchemaPropertyType,
} from './LlmLiteralJsonSchemaPropertyType';

export interface LlmLiteralJsonSchemaProperty {
  type: LlmLiteralJsonSchemaPropertyType;
  description: string;
  /** List of allowed string values for string type parameters */
  enum?: string[];
}
/**
 * zurg schema for the LlmLiteralJsonSchemaProperty model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmLiteralJsonSchemaProperty: core.serialization.Schema<
  any,
  LlmLiteralJsonSchemaProperty
> = core.serialization.object({
  type: core.serialization.lazy(() => llmLiteralJsonSchemaPropertyType),
  description: core.serialization.string(),
  enum: core.serialization.list(core.serialization.string()).optional(),
});
export const llmLiteralJsonSchemaPropertyResponse = llmLiteralJsonSchemaProperty;
export const llmLiteralJsonSchemaPropertyRequest = llmLiteralJsonSchemaProperty;
