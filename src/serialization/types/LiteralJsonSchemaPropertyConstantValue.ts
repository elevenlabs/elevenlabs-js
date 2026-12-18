import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  literalJsonSchemaPropertyConstantValueRequest,
  literalJsonSchemaPropertyConstantValueResponse,
} from '../../api/types/LiteralJsonSchemaPropertyConstantValue';

export const LiteralJsonSchemaPropertyConstantValue: core.serialization.Schema<
  LiteralJsonSchemaPropertyConstantValue.Raw,
  ElevenLabs.LiteralJsonSchemaPropertyConstantValue
> = literalJsonSchemaPropertyConstantValueResponse;

export declare namespace LiteralJsonSchemaPropertyConstantValue {
  export type Raw = string | number | number | boolean;
}
