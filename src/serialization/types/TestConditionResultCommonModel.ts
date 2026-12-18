import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testConditionResultCommonModelRequest,
  testConditionResultCommonModelResponse,
} from '../../api/types/TestConditionResultCommonModel';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';
import type { TestConditionRationaleCommonModel } from './TestConditionRationaleCommonModel';

export const TestConditionResultCommonModel: core.serialization.Schema<
  TestConditionResultCommonModel.Raw,
  ElevenLabs.TestConditionResultCommonModel
> = testConditionResultCommonModelResponse;

export declare namespace TestConditionResultCommonModel {
  export interface Raw {
    result: EvaluationSuccessResult.Raw;
    rationale?: TestConditionRationaleCommonModel.Raw | null;
  }
}
