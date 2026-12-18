import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTestsSummariesByIdsResponseModelRequest,
  getTestsSummariesByIdsResponseModelResponse,
} from '../../api/types/GetTestsSummariesByIdsResponseModel';
import type { UnitTestSummaryResponseModel } from './UnitTestSummaryResponseModel';

export const GetTestsSummariesByIdsResponseModel: core.serialization.Schema<
  GetTestsSummariesByIdsResponseModel.Raw,
  ElevenLabs.GetTestsSummariesByIdsResponseModel
> = getTestsSummariesByIdsResponseModelResponse;

export declare namespace GetTestsSummariesByIdsResponseModel {
  export interface Raw {
    tests: Record<string, UnitTestSummaryResponseModel.Raw>;
  }
}
