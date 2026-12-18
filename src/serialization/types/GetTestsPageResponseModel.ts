import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTestsPageResponseModelRequest,
  getTestsPageResponseModelResponse,
} from '../../api/types/GetTestsPageResponseModel';
import type { UnitTestSummaryResponseModel } from './UnitTestSummaryResponseModel';

export const GetTestsPageResponseModel: core.serialization.Schema<
  GetTestsPageResponseModel.Raw,
  ElevenLabs.GetTestsPageResponseModel
> = getTestsPageResponseModelResponse;

export declare namespace GetTestsPageResponseModel {
  export interface Raw {
    tests: UnitTestSummaryResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
