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
 * Schema for array elements.
 */
export type ArrayJsonSchemaPropertyOutputItems =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyOutput
  | ArrayJsonSchemaPropertyOutput
  | AnyOfJsonSchemaPropertyOutput;

export const arrayJsonSchemaPropertyOutputItems: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyOutputItems
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyOutput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyOutput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyOutput),
]);
export const arrayJsonSchemaPropertyOutputItemsResponse = arrayJsonSchemaPropertyOutputItems;
export const arrayJsonSchemaPropertyOutputItemsRequest = arrayJsonSchemaPropertyOutputItems;
