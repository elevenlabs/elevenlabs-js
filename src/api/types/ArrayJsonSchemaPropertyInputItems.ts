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
 * Schema for array elements.
 */
export type ArrayJsonSchemaPropertyInputItems =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyInput
  | ArrayJsonSchemaPropertyInput
  | AnyOfJsonSchemaPropertyInput;

export const arrayJsonSchemaPropertyInputItems: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyInputItems
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyInput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyInput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyInput),
]);
export const arrayJsonSchemaPropertyInputItemsResponse = arrayJsonSchemaPropertyInputItems;
export const arrayJsonSchemaPropertyInputItemsRequest = arrayJsonSchemaPropertyInputItems;
