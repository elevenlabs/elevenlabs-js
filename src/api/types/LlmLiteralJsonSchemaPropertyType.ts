import * as core from '../../core';
import { Type13, type13 } from './Type13';

export type LlmLiteralJsonSchemaPropertyType = Type13 | string[];

export const llmLiteralJsonSchemaPropertyType: core.serialization.Schema<
  any,
  LlmLiteralJsonSchemaPropertyType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type13),
  core.serialization.list(core.serialization.string()),
]);
export const llmLiteralJsonSchemaPropertyTypeResponse = llmLiteralJsonSchemaPropertyType;
export const llmLiteralJsonSchemaPropertyTypeRequest = llmLiteralJsonSchemaPropertyType;
