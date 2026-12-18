import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  arrayJsonSchemaPropertyOutputRequest,
  arrayJsonSchemaPropertyOutputResponse,
} from '../../api/types/ArrayJsonSchemaPropertyOutput';
import type { ArrayJsonSchemaPropertyOutputItems } from './ArrayJsonSchemaPropertyOutputItems';
import type { ArrayJsonSchemaPropertyOutputType } from './ArrayJsonSchemaPropertyOutputType';

export const ArrayJsonSchemaPropertyOutput: core.serialization.Schema<
  ArrayJsonSchemaPropertyOutput.Raw,
  ElevenLabs.ArrayJsonSchemaPropertyOutput
> = arrayJsonSchemaPropertyOutputResponse;

export declare namespace ArrayJsonSchemaPropertyOutput {
  export interface Raw {
    description?: string | null;
    dynamic_variable?: string | null;
    constant_value?: unknown[] | null;
    is_omitted?: boolean | null;
    type?: ArrayJsonSchemaPropertyOutputType.Raw | null;
    items?: ArrayJsonSchemaPropertyOutputItems.Raw | null;
  }
}
