import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionJsonSchemaPropertyConstantValueRequest,
  dataCollectionJsonSchemaPropertyConstantValueResponse,
} from '../../api/types/DataCollectionJsonSchemaPropertyConstantValue';

export const DataCollectionJsonSchemaPropertyConstantValue: core.serialization.Schema<
  DataCollectionJsonSchemaPropertyConstantValue.Raw,
  ElevenLabs.DataCollectionJsonSchemaPropertyConstantValue
> = dataCollectionJsonSchemaPropertyConstantValueResponse;

export declare namespace DataCollectionJsonSchemaPropertyConstantValue {
  export type Raw = string | number | number | boolean;
}
