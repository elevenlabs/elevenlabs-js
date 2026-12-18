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

export type ObjectJsonSchemaPropertyInputAdditionalProperties =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyInput
  | ArrayJsonSchemaPropertyInput
  | AnyOfJsonSchemaPropertyInput;

export const objectJsonSchemaPropertyInputAdditionalProperties: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyInputAdditionalProperties
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyInput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyInput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyInput),
]);
export const objectJsonSchemaPropertyInputAdditionalPropertiesResponse =
  objectJsonSchemaPropertyInputAdditionalProperties;
export const objectJsonSchemaPropertyInputAdditionalPropertiesRequest =
  objectJsonSchemaPropertyInputAdditionalProperties;
