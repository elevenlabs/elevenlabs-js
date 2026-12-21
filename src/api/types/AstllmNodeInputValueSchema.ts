import * as core from '../../core';
import {
  AstllmNodeInputValueSchemaType,
  astllmNodeInputValueSchemaType,
} from './AstllmNodeInputValueSchemaType';
import {
  LlmLiteralJsonSchemaProperty,
  llmLiteralJsonSchemaProperty,
} from './LlmLiteralJsonSchemaProperty';

export interface AstllmNodeInputValueSchema {
  type?: AstllmNodeInputValueSchemaType;
  valueSchema: LlmLiteralJsonSchemaProperty;
}
/**
 * zurg schema for the AstllmNodeInputValueSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astllmNodeInputValueSchema: core.serialization.Schema<
  any,
  AstllmNodeInputValueSchema
> = core.serialization.object({
  type: core.serialization.lazy(() => astllmNodeInputValueSchemaType).optional(),
  valueSchema: core.serialization.property(
    'value_schema',
    core.serialization.lazy(() => llmLiteralJsonSchemaProperty),
  ),
});
export const astllmNodeInputValueSchemaResponse = astllmNodeInputValueSchema;
export const astllmNodeInputValueSchemaRequest = astllmNodeInputValueSchema;
