import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { arrayJsonSchemaPropertyInputType } from '../../api/types/ArrayJsonSchemaPropertyInputType';

export const ArrayJsonSchemaPropertyInputType: core.serialization.Schema<
  ArrayJsonSchemaPropertyInputType.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyInputType
> = arrayJsonSchemaPropertyInputType;

export declare namespace ArrayJsonSchemaPropertyInputType {
  export type Raw = 'array';
}
