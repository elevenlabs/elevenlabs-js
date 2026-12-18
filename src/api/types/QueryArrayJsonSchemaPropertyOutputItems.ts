import * as core from '../../core';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';
import {
  ArrayJsonSchemaPropertyOutput,
  arrayJsonSchemaPropertyOutput,
} from './ArrayJsonSchemaPropertyOutput';
import {
  AnyOfJsonSchemaPropertyOutput,
  anyOfJsonSchemaPropertyOutput,
} from './AnyOfJsonSchemaPropertyOutput';

/**
 * Schema for each value; must be a string, number or boolean.
 */
export type QueryArrayJsonSchemaPropertyOutputItems =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyOutput
  | ArrayJsonSchemaPropertyOutput
  | AnyOfJsonSchemaPropertyOutput;

export const queryArrayJsonSchemaPropertyOutputItems: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyOutputItems
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyOutput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyOutput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyOutput),
]);
export const queryArrayJsonSchemaPropertyOutputItemsResponse =
  queryArrayJsonSchemaPropertyOutputItems;
export const queryArrayJsonSchemaPropertyOutputItemsRequest =
  queryArrayJsonSchemaPropertyOutputItems;
