import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  constantSchemaOverrideRequest,
  constantSchemaOverrideResponse,
} from '../../api/types/ConstantSchemaOverride';
import type { ConstantSchemaOverrideConstantValue } from './ConstantSchemaOverrideConstantValue';

export const ConstantSchemaOverride: core.serialization.Schema<
  ConstantSchemaOverride.Raw,
  ElevenLabs.ConstantSchemaOverride
> = constantSchemaOverrideResponse;

export declare namespace ConstantSchemaOverride {
  export interface Raw {
    constant_value: ConstantSchemaOverrideConstantValue.Raw | null;
  }
}
