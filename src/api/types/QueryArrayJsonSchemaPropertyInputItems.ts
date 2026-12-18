import * as core from '../../core';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import {
  ObjectJsonSchemaPropertyInput,
  objectJsonSchemaPropertyInput,
} from './ObjectJsonSchemaPropertyInput';
import {
  ArrayJsonSchemaPropertyInput,
  arrayJsonSchemaPropertyInput,
} from './ArrayJsonSchemaPropertyInput';
import {
  AnyOfJsonSchemaPropertyInput,
  anyOfJsonSchemaPropertyInput,
} from './AnyOfJsonSchemaPropertyInput';

/**
 * Schema for each value; must be a string, number or boolean.
 */
export type QueryArrayJsonSchemaPropertyInputItems =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyInput
  | ArrayJsonSchemaPropertyInput
  | AnyOfJsonSchemaPropertyInput;

export const queryArrayJsonSchemaPropertyInputItems: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyInputItems
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyInput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyInput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyInput),
]);
export const queryArrayJsonSchemaPropertyInputItemsResponse =
  queryArrayJsonSchemaPropertyInputItems;
export const queryArrayJsonSchemaPropertyInputItemsRequest = queryArrayJsonSchemaPropertyInputItems;
