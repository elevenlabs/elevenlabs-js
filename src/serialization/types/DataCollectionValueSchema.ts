import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionValueSchemaRequest,
  dataCollectionValueSchemaResponse,
} from '../../api/types/DataCollectionValueSchema';
import type { AllowedValues } from './AllowedValues';
import type { DataCollectionValueSchemaConstantValue } from './DataCollectionValueSchemaConstantValue';
import type { DataCollectionValueSchemaType } from './DataCollectionValueSchemaType';

export const DataCollectionValueSchema: core.serialization.Schema<
  DataCollectionValueSchema.Raw,
  ElevenLabs.DataCollectionValueSchema
> = dataCollectionValueSchemaResponse;

export declare namespace DataCollectionValueSchema {
  export interface Raw {
    type: DataCollectionValueSchemaType.Raw;
    description?: string | null;
    enum?: string[] | null;
    is_system_provided?: boolean | null;
    dynamic_variable?: string | null;
    allowed_values?: AllowedValues.Raw | null;
    allowed_values_dynamic_variable?: string | null;
    constant_value?: DataCollectionValueSchemaConstantValue.Raw | null;
    is_omitted?: boolean | null;
  }
}
