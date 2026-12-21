import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryParamsJsonSchemaInputPropertiesValueRequest,
  queryParamsJsonSchemaInputPropertiesValueResponse,
} from '../../api/types/QueryParamsJsonSchemaInputPropertiesValue';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { QueryArrayJsonSchemaPropertyInput } from './QueryArrayJsonSchemaPropertyInput';

export const QueryParamsJsonSchemaInputPropertiesValue: core.serialization.Schema<
  QueryParamsJsonSchemaInputPropertiesValue.Raw,
  ElevenLabs.QueryParamsJsonSchemaInputPropertiesValue
> = queryParamsJsonSchemaInputPropertiesValueResponse;

export declare namespace QueryParamsJsonSchemaInputPropertiesValue {
  export type Raw = LiteralJsonSchemaProperty.Raw | QueryArrayJsonSchemaPropertyInput.Raw;
}
