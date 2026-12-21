import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { arrayJsonSchemaPropertyOutputType } from '../../api/types/ArrayJsonSchemaPropertyOutputType';

export const ArrayJsonSchemaPropertyOutputType: core.serialization.Schema<
  ArrayJsonSchemaPropertyOutputType.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyOutputType
> = arrayJsonSchemaPropertyOutputType;

export declare namespace ArrayJsonSchemaPropertyOutputType {
  export type Raw = 'array';
}
