import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  batchFailureResponseModelRequest,
  batchFailureResponseModelResponse,
} from '../../api/types/BatchFailureResponseModel';
import type { BatchFailureResponseModelStatus } from './BatchFailureResponseModelStatus';

export const BatchFailureResponseModel: core.serialization.Schema<
  BatchFailureResponseModel.Raw,
  ElevenLabs.BatchFailureResponseModel
> = batchFailureResponseModelResponse as unknown as core.serialization.Schema<
  BatchFailureResponseModel.Raw,
  ElevenLabs.BatchFailureResponseModel
>;

export declare namespace BatchFailureResponseModel {
  export interface Raw {
    status: BatchFailureResponseModelStatus.Raw;
    error_code: number;
    error_status: string;
    error_message: string;
  }
}
