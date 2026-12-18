import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  arrayJsonSchemaPropertyInputRequest,
  arrayJsonSchemaPropertyInputResponse,
} from '../../api/types/ArrayJsonSchemaPropertyInput';
import type { ArrayJsonSchemaPropertyInputItems } from './ArrayJsonSchemaPropertyInputItems';
import type { ArrayJsonSchemaPropertyInputPropertyKind } from './ArrayJsonSchemaPropertyInputPropertyKind';
import type { ArrayJsonSchemaPropertyInputType } from './ArrayJsonSchemaPropertyInputType';

export const ArrayJsonSchemaPropertyInput: core.serialization.Schema<
  ArrayJsonSchemaPropertyInput.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyInput
> = arrayJsonSchemaPropertyInputResponse;

export declare namespace ArrayJsonSchemaPropertyInput {
  export interface Raw {
    property_kind?: ArrayJsonSchemaPropertyInputPropertyKind.Raw | null;
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: unknown[] | null;
    is_omitted?: boolean | null;
    type?: ArrayJsonSchemaPropertyInputType.Raw | null;
    items?: ArrayJsonSchemaPropertyInputItems.Raw | null;
  }
}
