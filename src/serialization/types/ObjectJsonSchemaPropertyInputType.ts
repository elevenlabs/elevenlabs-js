import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { objectJsonSchemaPropertyInputType } from '../../api/types/ObjectJsonSchemaPropertyInputType';

export const ObjectJsonSchemaPropertyInputType: core.serialization.Schema<
  ObjectJsonSchemaPropertyInputType.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyInputType
> = objectJsonSchemaPropertyInputType;

export declare namespace ObjectJsonSchemaPropertyInputType {
  export type Raw = 'object';
}
