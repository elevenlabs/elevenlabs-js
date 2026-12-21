import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionJsonSchemaPropertyRequest,
  dataCollectionJsonSchemaPropertyResponse,
} from '../../api/types/DataCollectionJsonSchemaProperty';
import type { AllowedValues } from './AllowedValues';
import type { DataCollectionJsonSchemaPropertyConstantValue } from './DataCollectionJsonSchemaPropertyConstantValue';
import type { DataCollectionJsonSchemaPropertyType } from './DataCollectionJsonSchemaPropertyType';

export const DataCollectionJsonSchemaProperty: core.serialization.Schema<
  DataCollectionJsonSchemaProperty.Raw,
  ElevenLabs.DataCollectionJsonSchemaProperty
> = dataCollectionJsonSchemaPropertyResponse;

export declare namespace DataCollectionJsonSchemaProperty {
  export interface Raw {
    type: DataCollectionJsonSchemaPropertyType.Raw;
    description?: string | null;
    enum?: string[] | null;
    is_system_provided?: boolean | null;
    dynamic_variable?: string | null;
    allowed_values?: AllowedValues.Raw | null;
    allowed_values_dynamic_variable?: string | null;
    constant_value?: DataCollectionJsonSchemaPropertyConstantValue.Raw | null;
    is_omitted?: boolean | null;
  }
}
