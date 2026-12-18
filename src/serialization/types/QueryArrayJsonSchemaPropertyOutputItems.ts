import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queryArrayJsonSchemaPropertyOutputItemsRequest,
  queryArrayJsonSchemaPropertyOutputItemsResponse,
} from '../../api/types/QueryArrayJsonSchemaPropertyOutputItems';
import type { AnyOfJsonSchemaPropertyOutput } from './AnyOfJsonSchemaPropertyOutput';
import type { ArrayJsonSchemaPropertyOutput } from './ArrayJsonSchemaPropertyOutput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';

export const QueryArrayJsonSchemaPropertyOutputItems: core.serialization.Schema<
  QueryArrayJsonSchemaPropertyOutputItems.Raw,
  ElevenLabs.QueryArrayJsonSchemaPropertyOutputItems
> = queryArrayJsonSchemaPropertyOutputItemsResponse;

export declare namespace QueryArrayJsonSchemaPropertyOutputItems {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyOutput.Raw
    | ArrayJsonSchemaPropertyOutput.Raw
    | AnyOfJsonSchemaPropertyOutput.Raw;
}
