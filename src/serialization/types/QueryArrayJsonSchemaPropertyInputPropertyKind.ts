import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queryArrayJsonSchemaPropertyInputPropertyKind } from '../../api/types/QueryArrayJsonSchemaPropertyInputPropertyKind';

export const QueryArrayJsonSchemaPropertyInputPropertyKind: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyInputPropertyKind.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyInputPropertyKind
> = queryArrayJsonSchemaPropertyInputPropertyKind;

export declare namespace QueryArrayJsonSchemaPropertyInputPropertyKind {
  export type Raw = 'array' | 'object';
}
