import * as core from '../../core';
import { Type12, type12 } from './Type12';

export type LlmLiteralJsonSchemaPropertyType = Type12 | string[];

export const llmLiteralJsonSchemaPropertyType: core.serialization.Schema<
  any,
  LlmLiteralJsonSchemaPropertyType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type12),
  core.serialization.list(core.serialization.string()),
]);
export const llmLiteralJsonSchemaPropertyTypeResponse = llmLiteralJsonSchemaPropertyType;
export const llmLiteralJsonSchemaPropertyTypeRequest = llmLiteralJsonSchemaPropertyType;
