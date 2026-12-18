import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryArrayJsonSchemaPropertyInputItemsRequest,
  queryArrayJsonSchemaPropertyInputItemsResponse,
} from '../../api/types/QueryArrayJsonSchemaPropertyInputItems';
import type { AnyOfJsonSchemaPropertyInput } from './AnyOfJsonSchemaPropertyInput';
import type { ArrayJsonSchemaPropertyInput } from './ArrayJsonSchemaPropertyInput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';

export const QueryArrayJsonSchemaPropertyInputItems: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyInputItems.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyInputItems
> = queryArrayJsonSchemaPropertyInputItemsResponse;

export declare namespace QueryArrayJsonSchemaPropertyInputItems {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyInput.Raw
    | ArrayJsonSchemaPropertyInput.Raw
    | AnyOfJsonSchemaPropertyInput.Raw;
}
