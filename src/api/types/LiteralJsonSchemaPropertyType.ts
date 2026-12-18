import * as core from '../../core';
import { Type11, type11 } from './Type11';

export type LiteralJsonSchemaPropertyType = Type11 | string[];

export const literalJsonSchemaPropertyType: core.serialization.Schema<
  any,
  LiteralJsonSchemaPropertyType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type11),
  core.serialization.list(core.serialization.string()),
]);
export const literalJsonSchemaPropertyTypeResponse = literalJsonSchemaPropertyType;
export const literalJsonSchemaPropertyTypeRequest = literalJsonSchemaPropertyType;
