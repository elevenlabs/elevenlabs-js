import * as core from '../../core';
import { Type12, type12 } from './Type12';

export type LiteralJsonSchemaPropertyType = Type12 | string[];

export const literalJsonSchemaPropertyType: core.serialization.Schema<
  any,
  LiteralJsonSchemaPropertyType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type12),
  core.serialization.list(core.serialization.string()),
]);
export const literalJsonSchemaPropertyTypeResponse = literalJsonSchemaPropertyType;
export const literalJsonSchemaPropertyTypeRequest = literalJsonSchemaPropertyType;
