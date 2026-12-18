import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  arrayJsonSchemaPropertyInputItemsRequest,
  arrayJsonSchemaPropertyInputItemsResponse,
} from '../../api/types/ArrayJsonSchemaPropertyInputItems';
import type { AnyOfJsonSchemaPropertyInput } from './AnyOfJsonSchemaPropertyInput';
import type { ArrayJsonSchemaPropertyInput } from './ArrayJsonSchemaPropertyInput';
import type { LiteralJsonSchemaProperty } from './LiteralJsonSchemaProperty';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';

export const ArrayJsonSchemaPropertyInputItems: core.serialization.Schema<
  ArrayJsonSchemaPropertyInputItems.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyInputItems
> = arrayJsonSchemaPropertyInputItemsResponse;

export declare namespace ArrayJsonSchemaPropertyInputItems {
  export type Raw =
    | LiteralJsonSchemaProperty.Raw
    | ObjectJsonSchemaPropertyInput.Raw
    | ArrayJsonSchemaPropertyInput.Raw
    | AnyOfJsonSchemaPropertyInput.Raw;
}
