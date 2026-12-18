import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionValueSchemaConstantValueRequest,
  dataCollectionValueSchemaConstantValueResponse,
} from '../../api/types/DataCollectionValueSchemaConstantValue';

export const DataCollectionValueSchemaConstantValue: core.serialization.Schema<
  DataCollectionValueSchemaConstantValue.Raw,
  ElevenLabs.DataCollectionValueSchemaConstantValue
> = dataCollectionValueSchemaConstantValueResponse;

export declare namespace DataCollectionValueSchemaConstantValue {
  export type Raw = string | number | number | boolean;
}
