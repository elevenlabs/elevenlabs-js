import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryArrayJsonSchemaPropertyInputRequest,
  queryArrayJsonSchemaPropertyInputResponse,
} from '../../api/types/QueryArrayJsonSchemaPropertyInput';
import type { QueryArrayJsonSchemaPropertyInputItems } from './QueryArrayJsonSchemaPropertyInputItems';
import type { QueryArrayJsonSchemaPropertyInputPropertyKind } from './QueryArrayJsonSchemaPropertyInputPropertyKind';
import type { QueryArrayJsonSchemaPropertyInputType } from './QueryArrayJsonSchemaPropertyInputType';

export const QueryArrayJsonSchemaPropertyInput: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyInput.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyInput
> = queryArrayJsonSchemaPropertyInputResponse;

export declare namespace QueryArrayJsonSchemaPropertyInput {
  export interface Raw {
    property_kind?: QueryArrayJsonSchemaPropertyInputPropertyKind.Raw | null;
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: unknown[] | null;
    is_omitted?: boolean | null;
    type: QueryArrayJsonSchemaPropertyInputType.Raw;
    items?: QueryArrayJsonSchemaPropertyInputItems.Raw | null;
  }
}
