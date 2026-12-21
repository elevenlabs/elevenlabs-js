import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionResultCommonModelRequest,
  dataCollectionResultCommonModelResponse,
} from '../../api/types/DataCollectionResultCommonModel';
import type { DataCollectionJsonSchemaProperty } from './DataCollectionJsonSchemaProperty';

export const DataCollectionResultCommonModel: core.serialization.Schema<
  DataCollectionResultCommonModel.Raw,
  ElevenLabs.DataCollectionResultCommonModel
> = dataCollectionResultCommonModelResponse;

export declare namespace DataCollectionResultCommonModel {
  export interface Raw {
    data_collection_id: string;
    name?: string | null;
    value?: unknown | null;
    json_schema?: DataCollectionJsonSchemaProperty.Raw | null;
    rationale: string;
  }
}
