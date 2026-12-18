import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyInputPropertiesValueRequest,
  objectJsonSchemaPropertyInputPropertiesValueResponse,
} from '../../api/types/ObjectJsonSchemaPropertyInputPropertiesValue';
import type { AnyOfJsonSchemaPropertyInput } from './AnyOfJsonSchemaPropertyInput';
import type { ArrayJsonSchemaPropertyInput } from './ArrayJsonSchemaPropertyInput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';

export const ObjectJsonSchemaPropertyInputPropertiesValue: core.serialization.Schema<
  ObjectJsonSchemaPropertyInputPropertiesValue.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyInputPropertiesValue
> = objectJsonSchemaPropertyInputPropertiesValueResponse;

export declare namespace ObjectJsonSchemaPropertyInputPropertiesValue {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyInput.Raw
    | ArrayJsonSchemaPropertyInput.Raw
    | AnyOfJsonSchemaPropertyInput.Raw;
}
