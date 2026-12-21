import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  objectJsonSchemaPropertyOutputRequest,
  objectJsonSchemaPropertyOutputResponse,
} from '../../api/types/ObjectJsonSchemaPropertyOutput';
import type { ObjectJsonSchemaPropertyOutputAdditionalProperties } from './ObjectJsonSchemaPropertyOutputAdditionalProperties';
import type { ObjectJsonSchemaPropertyOutputPropertiesValue } from './ObjectJsonSchemaPropertyOutputPropertiesValue';
import type { ObjectJsonSchemaPropertyOutputType } from './ObjectJsonSchemaPropertyOutputType';
import type { RequiredConstraints } from './RequiredConstraints';

export const ObjectJsonSchemaPropertyOutput: core.serialization.Schema<
  ObjectJsonSchemaPropertyOutput.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyOutput
> = objectJsonSchemaPropertyOutputResponse;

export declare namespace ObjectJsonSchemaPropertyOutput {
  export interface Raw {
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: Record<string, unknown> | null;
    is_omitted?: boolean | null;
    type?: ObjectJsonSchemaPropertyOutputType.Raw | null;
    required?: string[] | null;
    properties?: Record<string, ObjectJsonSchemaPropertyOutputPropertiesValue.Raw> | null;
    required_constraints?: RequiredConstraints.Raw | null;
    additional_properties?: ObjectJsonSchemaPropertyOutputAdditionalProperties.Raw | null;
  }
}
