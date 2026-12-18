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

export type ObjectJsonSchemaPropertyInputPropertiesValue =
  | LiteralJsonSchemaProperty
  | ObjectJsonSchemaPropertyInput
  | ArrayJsonSchemaPropertyInput
  | AnyOfJsonSchemaPropertyInput;

export const objectJsonSchemaPropertyInputPropertiesValue: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyInputPropertiesValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => literalJsonSchemaProperty),
  core.serialization.lazy(() => objectJsonSchemaPropertyInput),
  core.serialization.lazy(() => arrayJsonSchemaPropertyInput),
  core.serialization.lazy(() => anyOfJsonSchemaPropertyInput),
]);
export const objectJsonSchemaPropertyInputPropertiesValueResponse =
  objectJsonSchemaPropertyInputPropertiesValue;
export const objectJsonSchemaPropertyInputPropertiesValueRequest =
  objectJsonSchemaPropertyInputPropertiesValue;
