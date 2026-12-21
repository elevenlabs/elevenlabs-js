import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryParamsJsonSchemaInputRequest,
  queryParamsJsonSchemaInputResponse,
} from '../../api/types/QueryParamsJsonSchemaInput';
import type { QueryParamsJsonSchemaInputPropertiesValue } from './QueryParamsJsonSchemaInputPropertiesValue';

export const QueryParamsJsonSchemaInput: core.serialization.Schema<
  QueryParamsJsonSchemaInput.Raw,
  ElevenLabs.QueryParamsJsonSchemaInput
> = queryParamsJsonSchemaInputResponse;

export declare namespace QueryParamsJsonSchemaInput {
  export interface Raw {
    properties: Record<string, QueryParamsJsonSchemaInputPropertiesValue.Raw>;
    required?: string[] | null;
  }
}
