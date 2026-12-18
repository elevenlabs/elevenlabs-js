import * as core from '../../core';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import {
  QueryArrayJsonSchemaPropertyInput,
  queryArrayJsonSchemaPropertyInput,
} from './QueryArrayJsonSchemaPropertyInput';

export type QueryParamsJsonSchemaInputPropertiesValue =
  | LiteralJsonSchemaProperty
  | QueryArrayJsonSchemaPropertyInput;

export const queryParamsJsonSchemaInputPropertiesValue: core.serialization.Schema<
  any,
  QueryParamsJsonSchemaInputPropertiesValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => queryArrayJsonSchemaPropertyInput),
]);
export const queryParamsJsonSchemaInputPropertiesValueResponse =
  queryParamsJsonSchemaInputPropertiesValue;
export const queryParamsJsonSchemaInputPropertiesValueRequest =
  queryParamsJsonSchemaInputPropertiesValue;
