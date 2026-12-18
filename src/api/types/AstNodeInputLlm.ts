import * as core from '../../core';
import {
  LlmLiteralJsonSchemaProperty,
  llmLiteralJsonSchemaProperty,
} from './LlmLiteralJsonSchemaProperty';

export interface AstNodeInputLlm {
  valueSchema?: LlmLiteralJsonSchemaProperty;
  /** The prompt to evaluate to a boolean value. Deprecated. Use a boolean schema instead. */
  prompt?: string;
}
/**
 * zurg schema for the AstNodeInputLlm model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astNodeInputLlm: core.serialization.Schema<any, AstNodeInputLlm> =
  core.serialization.object({
    valueSchema: core.serialization.property(
      'value_schema',
      core.serialization.lazy(() => llmLiteralJsonSchemaProperty).optional(),
    ),
    prompt: core.serialization.string().optional(),
  });
export const astNodeInputLlmResponse = astNodeInputLlm;
export const astNodeInputLlmRequest = astNodeInputLlm;
