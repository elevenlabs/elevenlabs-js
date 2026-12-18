import * as core from '../../core';
import {
  BatchFailureResponseModelStatus,
  batchFailureResponseModelStatus,
} from './BatchFailureResponseModelStatus';

export interface BatchFailureResponseModel {
  status: 'failure';
  errorCode: number;
  errorStatus: string;
  errorMessage: string;
}
/**
 * zurg schema for the BatchFailureResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const batchFailureResponseModel: core.serialization.Schema<any, BatchFailureResponseModel> =
  core.serialization.object({
    errorCode: core.serialization.property('error_code', core.serialization.number()),
    errorStatus: core.serialization.property('error_status', core.serialization.string()),
    errorMessage: core.serialization.property('error_message', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, BatchFailureResponseModel>;
export const batchFailureResponseModelResponse = batchFailureResponseModel;
export const batchFailureResponseModelRequest = batchFailureResponseModel;
