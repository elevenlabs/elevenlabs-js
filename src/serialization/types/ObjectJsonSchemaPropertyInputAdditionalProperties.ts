import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyInputAdditionalPropertiesRequest,
  objectJsonSchemaPropertyInputAdditionalPropertiesResponse,
} from '../../api/types/ObjectJsonSchemaPropertyInputAdditionalProperties';
import type { AnyOfJsonSchemaPropertyInput } from './AnyOfJsonSchemaPropertyInput';
import type { ArrayJsonSchemaPropertyInput } from './ArrayJsonSchemaPropertyInput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';

export const ObjectJsonSchemaPropertyInputAdditionalProperties: core.serialization.Schema<
  ObjectJsonSchemaPropertyInputAdditionalProperties.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyInputAdditionalProperties
> = objectJsonSchemaPropertyInputAdditionalPropertiesResponse;

export declare namespace ObjectJsonSchemaPropertyInputAdditionalProperties {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyInput.Raw
    | ArrayJsonSchemaPropertyInput.Raw
    | AnyOfJsonSchemaPropertyInput.Raw;
}
