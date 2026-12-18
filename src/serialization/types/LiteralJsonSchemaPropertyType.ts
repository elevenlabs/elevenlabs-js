import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  literalJsonSchemaPropertyTypeRequest,
  literalJsonSchemaPropertyTypeResponse,
} from '../../api/types/LiteralJsonSchemaPropertyType';
import type { Type11 } from './Type11';

export const LiteralJsonSchemaPropertyType: core.serialization.Schema<
  LiteralJsonSchemaPropertyType.Raw,
  ElevenLabs.LiteralJsonSchemaPropertyType
> = literalJsonSchemaPropertyTypeResponse;

export declare namespace LiteralJsonSchemaPropertyType {
  export type Raw = Type11.Raw | string[];
}
