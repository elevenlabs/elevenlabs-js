import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queryArrayJsonSchemaPropertyOutputType } from '../../api/types/QueryArrayJsonSchemaPropertyOutputType';

export const QueryArrayJsonSchemaPropertyOutputType: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyOutputType.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyOutputType
> = queryArrayJsonSchemaPropertyOutputType;

export declare namespace QueryArrayJsonSchemaPropertyOutputType {
  export type Raw = 'array';
}
