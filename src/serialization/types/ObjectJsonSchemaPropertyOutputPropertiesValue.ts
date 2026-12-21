import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyOutputPropertiesValueRequest,
  objectJsonSchemaPropertyOutputPropertiesValueResponse,
} from '../../api/types/ObjectJsonSchemaPropertyOutputPropertiesValue';
import type { AnyOfJsonSchemaPropertyOutput } from './AnyOfJsonSchemaPropertyOutput';
import type { ArrayJsonSchemaPropertyOutput } from './ArrayJsonSchemaPropertyOutput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';

export const ObjectJsonSchemaPropertyOutputPropertiesValue: core.serialization.Schema<
  ObjectJsonSchemaPropertyOutputPropertiesValue.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyOutputPropertiesValue
> = objectJsonSchemaPropertyOutputPropertiesValueResponse;

export declare namespace ObjectJsonSchemaPropertyOutputPropertiesValue {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyOutput.Raw
    | ArrayJsonSchemaPropertyOutput.Raw
    | AnyOfJsonSchemaPropertyOutput.Raw;
}
