import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryParamsJsonSchemaOutputPropertiesValueRequest,
  queryParamsJsonSchemaOutputPropertiesValueResponse,
} from '../../api/types/QueryParamsJsonSchemaOutputPropertiesValue';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { QueryArrayJsonSchemaPropertyOutput } from './QueryArrayJsonSchemaPropertyOutput';

export const QueryParamsJsonSchemaOutputPropertiesValue: core.serialization.Schema<
  QueryParamsJsonSchemaOutputPropertiesValue.Raw,
  ElevenLabs.QueryParamsJsonSchemaOutputPropertiesValue
> = queryParamsJsonSchemaOutputPropertiesValueResponse;

export declare namespace QueryParamsJsonSchemaOutputPropertiesValue {
  export type Raw = LiteralJsonSchemaProperty.Raw | QueryArrayJsonSchemaPropertyOutput.Raw;
}
