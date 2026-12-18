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

export type ObjectJsonSchemaPropertyOutputPropertiesValue =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyOutput
  | ArrayJsonSchemaPropertyOutput
  | AnyOfJsonSchemaPropertyOutput;

export const objectJsonSchemaPropertyOutputPropertiesValue: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyOutputPropertiesValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyOutput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyOutput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyOutput),
]);
export const objectJsonSchemaPropertyOutputPropertiesValueResponse =
  objectJsonSchemaPropertyOutputPropertiesValue;
export const objectJsonSchemaPropertyOutputPropertiesValueRequest =
  objectJsonSchemaPropertyOutputPropertiesValue;
