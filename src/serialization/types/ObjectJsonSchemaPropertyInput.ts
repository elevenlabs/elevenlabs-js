import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyInputRequest,
  objectJsonSchemaPropertyInputResponse,
} from '../../api/types/ObjectJsonSchemaPropertyInput';
import type { ObjectJsonSchemaPropertyInputAdditionalProperties } from './ObjectJsonSchemaPropertyInputAdditionalProperties';
import type { ObjectJsonSchemaPropertyInputPropertiesValue } from './ObjectJsonSchemaPropertyInputPropertiesValue';
import type { ObjectJsonSchemaPropertyInputPropertyKind } from './ObjectJsonSchemaPropertyInputPropertyKind';
import type { ObjectJsonSchemaPropertyInputType } from './ObjectJsonSchemaPropertyInputType';
import type { RequiredConstraints } from './RequiredConstraints';

export const ObjectJsonSchemaPropertyInput: core.serialization.Schema<
  ObjectJsonSchemaPropertyInput.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyInput
> = objectJsonSchemaPropertyInputResponse;

export declare namespace ObjectJsonSchemaPropertyInput {
  export interface Raw {
    property_kind?: ObjectJsonSchemaPropertyInputPropertyKind.Raw | null;
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: Record<string, unknown> | null;
    is_omitted?: boolean | null;
    type?: ObjectJsonSchemaPropertyInputType.Raw | null;
    required?: string[] | null;
    properties?: Record<string, ObjectJsonSchemaPropertyInputPropertiesValue.Raw> | null;
    required_constraints?: RequiredConstraints.Raw | null;
    additional_properties?: ObjectJsonSchemaPropertyInputAdditionalProperties.Raw | null;
  }
}
