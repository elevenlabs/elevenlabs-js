import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { objectJsonSchemaPropertyOutputType } from '../../api/types/ObjectJsonSchemaPropertyOutputType';

export const ObjectJsonSchemaPropertyOutputType: core.serialization.Schema<
  ObjectJsonSchemaPropertyOutputType.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyOutputType
> = objectJsonSchemaPropertyOutputType;

export declare namespace ObjectJsonSchemaPropertyOutputType {
  export type Raw = 'object';
}
