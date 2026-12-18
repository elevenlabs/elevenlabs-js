import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testsFeatureUsageCommonModelRequest,
  testsFeatureUsageCommonModelResponse,
} from '../../api/types/TestsFeatureUsageCommonModel';

export const TestsFeatureUsageCommonModel: core.serialization.Schema<
  TestsFeatureUsageCommonModel.Raw,
  ElevenLabs.TestsFeatureUsageCommonModel
> = testsFeatureUsageCommonModelResponse;

export declare namespace TestsFeatureUsageCommonModel {
  export interface Raw {
    enabled?: boolean | null;
    tests_ran_after_last_modification?: boolean | null;
    tests_ran_in_last_7_days?: boolean | null;
  }
}
