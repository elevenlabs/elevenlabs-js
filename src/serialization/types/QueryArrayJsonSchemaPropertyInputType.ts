import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queryArrayJsonSchemaPropertyInputType } from '../../api/types/QueryArrayJsonSchemaPropertyInputType';

export const QueryArrayJsonSchemaPropertyInputType: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyInputType.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyInputType
> = queryArrayJsonSchemaPropertyInputType;

export declare namespace QueryArrayJsonSchemaPropertyInputType {
  export type Raw = 'array';
}
