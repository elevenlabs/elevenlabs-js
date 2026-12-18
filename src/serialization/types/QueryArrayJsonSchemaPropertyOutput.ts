import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryArrayJsonSchemaPropertyOutputRequest,
  queryArrayJsonSchemaPropertyOutputResponse,
} from '../../api/types/QueryArrayJsonSchemaPropertyOutput';
import type { QueryArrayJsonSchemaPropertyOutputItems } from './QueryArrayJsonSchemaPropertyOutputItems';
import type { QueryArrayJsonSchemaPropertyOutputType } from './QueryArrayJsonSchemaPropertyOutputType';

export const QueryArrayJsonSchemaPropertyOutput: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyOutput.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyOutput
> = queryArrayJsonSchemaPropertyOutputResponse;

export declare namespace QueryArrayJsonSchemaPropertyOutput {
  export interface Raw {
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: unknown[] | null;
    is_omitted?: boolean | null;
    type: QueryArrayJsonSchemaPropertyOutputType.Raw;
    items?: QueryArrayJsonSchemaPropertyOutputItems.Raw | null;
  }
}
