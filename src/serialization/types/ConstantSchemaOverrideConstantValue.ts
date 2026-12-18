import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  constantSchemaOverrideConstantValueRequest,
  constantSchemaOverrideConstantValueResponse,
} from '../../api/types/ConstantSchemaOverrideConstantValue';

export const ConstantSchemaOverrideConstantValue: core.serialization.Schema<
  ConstantSchemaOverrideConstantValue.Raw,
  ElevenLabs.ConstantSchemaOverrideConstantValue
> = constantSchemaOverrideConstantValueResponse;

export declare namespace ConstantSchemaOverrideConstantValue {
  export type Raw = string | number | number | boolean | unknown[] | Record<string, unknown>;
}
