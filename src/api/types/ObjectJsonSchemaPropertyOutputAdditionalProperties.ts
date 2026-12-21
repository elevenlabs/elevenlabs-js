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

export type ObjectJsonSchemaPropertyOutputAdditionalProperties =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyOutput
  | ArrayJsonSchemaPropertyOutput
  | AnyOfJsonSchemaPropertyOutput;

export const objectJsonSchemaPropertyOutputAdditionalProperties: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyOutputAdditionalProperties
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyOutput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyOutput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyOutput),
]);
export const objectJsonSchemaPropertyOutputAdditionalPropertiesResponse =
  objectJsonSchemaPropertyOutputAdditionalProperties;
export const objectJsonSchemaPropertyOutputAdditionalPropertiesRequest =
  objectJsonSchemaPropertyOutputAdditionalProperties;
