import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { objectJsonSchemaPropertyInputPropertyKind } from '../../api/types/ObjectJsonSchemaPropertyInputPropertyKind';

export const ObjectJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  ObjectJsonSchemaPropertyInputPropertyKind.Raw,
  ElevenLabs.ObjectJsonSchemaPropertyInputPropertyKind
> = objectJsonSchemaPropertyInputPropertyKind;

export declare namespace ObjectJsonSchemaPropertyInputPropertyKind {
  export type Raw = 'array' | 'object';
}
