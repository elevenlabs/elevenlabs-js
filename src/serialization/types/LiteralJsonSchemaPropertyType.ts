import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  literalJsonSchemaPropertyTypeRequest,
  literalJsonSchemaPropertyTypeResponse,
} from '../../api/types/LiteralJsonSchemaPropertyType';
import type { Type12 } from './Type12';

export const LiteralJsonSchemaPropertyType: core.serialization.Schema<
  LiteralJsonSchemaPropertyType.Raw,
  ElevenLabs.LiteralJsonSchemaPropertyType
> = literalJsonSchemaPropertyTypeResponse;

export declare namespace LiteralJsonSchemaPropertyType {
  export type Raw = Type12.Raw | string[];
}
