import * as core from '../../core';
import { AstllmNodeOutputType, astllmNodeOutputType } from './AstllmNodeOutputType';
import {
  LlmLiteralJsonSchemaProperty,
  llmLiteralJsonSchemaProperty,
} from './LlmLiteralJsonSchemaProperty';

export interface AstllmNodeOutput {
  type: 'llm';
  valueSchema: LlmLiteralJsonSchemaProperty;
  /** The prompt to evaluate to a boolean value. Deprecated. Use a boolean schema instead. */
  prompt: string;
}
/**
 * zurg schema for the AstllmNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astllmNodeOutput: core.serialization.Schema<any, AstllmNodeOutput> =
  core.serialization.object({
    valueSchema: core.serialization.property(
      'value_schema',
      core.serialization.lazy(() => llmLiteralJsonSchemaProperty),
    ),
    prompt: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, AstllmNodeOutput>;
export const astllmNodeOutputResponse = astllmNodeOutput;
export const astllmNodeOutputRequest = astllmNodeOutput;
