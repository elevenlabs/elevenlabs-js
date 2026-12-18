import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  arrayJsonSchemaPropertyOutputItemsRequest,
  arrayJsonSchemaPropertyOutputItemsResponse,
} from '../../api/types/ArrayJsonSchemaPropertyOutputItems';
import type { AnyOfJsonSchemaPropertyOutput } from './AnyOfJsonSchemaPropertyOutput';
import type { ArrayJsonSchemaPropertyOutput } from './ArrayJsonSchemaPropertyOutput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';

export const ArrayJsonSchemaPropertyOutputItems: core.serialization.Schema<
  ArrayJsonSchemaPropertyOutputItems.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyOutputItems
> = arrayJsonSchemaPropertyOutputItemsResponse;

export declare namespace ArrayJsonSchemaPropertyOutputItems {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyOutput.Raw
    | ArrayJsonSchemaPropertyOutput.Raw
    | AnyOfJsonSchemaPropertyOutput.Raw;
}
