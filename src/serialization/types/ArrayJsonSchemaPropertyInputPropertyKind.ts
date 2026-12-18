import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { arrayJsonSchemaPropertyInputPropertyKind } from '../../api/types/ArrayJsonSchemaPropertyInputPropertyKind';

export const ArrayJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  ArrayJsonSchemaPropertyInputPropertyKind.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyInputPropertyKind
> = arrayJsonSchemaPropertyInputPropertyKind;

export declare namespace ArrayJsonSchemaPropertyInputPropertyKind {
  export type Raw = 'array' | 'object';
}
