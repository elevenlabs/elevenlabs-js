import * as core from '../../core';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import {
  TestConditionRationaleCommonModel,
  testConditionRationaleCommonModel,
} from './TestConditionRationaleCommonModel';

export interface TestConditionResultCommonModel {
  result: EvaluationSuccessResult;
  rationale?: TestConditionRationaleCommonModel;
}
/**
 * zurg schema for the TestConditionResultCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testConditionResultCommonModel: core.serialization.Schema<
  any,
  TestConditionResultCommonModel
> = core.serialization.object({
  result: core.serialization.lazy(() => evaluationSuccessResult),
  rationale: core.serialization.lazy(() => testConditionRationaleCommonModel).optional(),
});
export const testConditionResultCommonModelResponse = testConditionResultCommonModel;
export const testConditionResultCommonModelRequest = testConditionResultCommonModel;
