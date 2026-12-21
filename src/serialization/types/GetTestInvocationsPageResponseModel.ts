import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTestInvocationsPageResponseModelRequest,
  getTestInvocationsPageResponseModelResponse,
} from '../../api/types/GetTestInvocationsPageResponseModel';
import type { ListResponseMeta } from './ListResponseMeta';
import type { TestInvocationSummaryResponseModel } from './TestInvocationSummaryResponseModel';

export const GetTestInvocationsPageResponseModel: core.serialization.Schema<
  GetTestInvocationsPageResponseModel.Raw,
  ElevenLabs.GetTestInvocationsPageResponseModel
> = getTestInvocationsPageResponseModelResponse;

export declare namespace GetTestInvocationsPageResponseModel {
  export interface Raw {
    meta?: ListResponseMeta.Raw | null;
    results: TestInvocationSummaryResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
