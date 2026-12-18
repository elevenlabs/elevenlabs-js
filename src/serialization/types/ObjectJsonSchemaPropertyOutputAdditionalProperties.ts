import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyOutputAdditionalPropertiesRequest,
  objectJsonSchemaPropertyOutputAdditionalPropertiesResponse,
} from '../../api/types/ObjectJsonSchemaPropertyOutputAdditionalProperties';
import type { AnyOfJsonSchemaPropertyOutput } from './AnyOfJsonSchemaPropertyOutput';
import type { ArrayJsonSchemaPropertyOutput } from './ArrayJsonSchemaPropertyOutput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';

export const ObjectJsonSchemaPropertyOutputAdditionalProperties: core.serialization.Schema<
  ObjectJsonSchemaPropertyOutputAdditionalProperties.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyOutputAdditionalProperties
> = objectJsonSchemaPropertyOutputAdditionalPropertiesResponse;

export declare namespace ObjectJsonSchemaPropertyOutputAdditionalProperties {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyOutput.Raw
    | ArrayJsonSchemaPropertyOutput.Raw
    | AnyOfJsonSchemaPropertyOutput.Raw;
}
