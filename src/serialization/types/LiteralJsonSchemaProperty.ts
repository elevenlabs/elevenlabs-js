import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  literalJsonSchemaPropertyRequest,
  literalJsonSchemaPropertyResponse,
} from '../../api/types/LiteralJsonSchemaProperty';
import type { AllowedValues } from './AllowedValues';
import type { LiteralJsonSchemaPropertyConstantValue } from './LiteralJsonSchemaPropertyConstantValue';
import type { LiteralJsonSchemaPropertyType } from './LiteralJsonSchemaPropertyType';

export const LiteralJsonSchemaProperty: core.serialization.Schema<
  LiteralJsonSchemaProperty.Raw,
  ElevenLabs.LiteralJsonSchemaProperty
> = literalJsonSchemaPropertyResponse;

export declare namespace LiteralJsonSchemaProperty {
  export interface Raw {
    type: LiteralJsonSchemaPropertyType.Raw;
    description?: string | null;
    enum?: string[] | null;
    is_system_provided?: boolean | null;
    dynamic_variable?: string | null;
    allowed_values?: AllowedValues.Raw | null;
    allowed_values_dynamic_variable?: string | null;
    constant_value?: LiteralJsonSchemaPropertyConstantValue.Raw | null;
    is_omitted?: boolean | null;
  }
}
