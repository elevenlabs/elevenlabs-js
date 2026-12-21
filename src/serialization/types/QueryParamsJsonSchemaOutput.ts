import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryParamsJsonSchemaOutputRequest,
  queryParamsJsonSchemaOutputResponse,
} from '../../api/types/QueryParamsJsonSchemaOutput';
import type { QueryParamsJsonSchemaOutputPropertiesValue } from './QueryParamsJsonSchemaOutputPropertiesValue';

export const QueryParamsJsonSchemaOutput: core.serialization.Schema<
  QueryParamsJsonSchemaOutput.Raw,
  ElevenLabs.QueryParamsJsonSchemaOutput
> = queryParamsJsonSchemaOutputResponse;

export declare namespace QueryParamsJsonSchemaOutput {
  export interface Raw {
    properties: Record<string, QueryParamsJsonSchemaOutputPropertiesValue.Raw>;
    required?: string[] | null;
  }
}
