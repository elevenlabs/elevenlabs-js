import * as core from '../../core';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import {
  QueryArrayJsonSchemaPropertyOutput,
  queryArrayJsonSchemaPropertyOutput,
} from './QueryArrayJsonSchemaPropertyOutput';

export type QueryParamsJsonSchemaOutputPropertiesValue =
  | LiteralJsonSchemaProperty
  | QueryArrayJsonSchemaPropertyOutput;

export const queryParamsJsonSchemaOutputPropertiesValue: core.serialization.Schema<
  any,
  QueryParamsJsonSchemaOutputPropertiesValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => queryArrayJsonSchemaPropertyOutput),
]);
export const queryParamsJsonSchemaOutputPropertiesValueResponse =
  queryParamsJsonSchemaOutputPropertiesValue;
export const queryParamsJsonSchemaOutputPropertiesValueRequest =
  queryParamsJsonSchemaOutputPropertiesValue;
