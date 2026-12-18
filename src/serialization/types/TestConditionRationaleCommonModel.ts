import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testConditionRationaleCommonModelRequest,
  testConditionRationaleCommonModelResponse,
} from '../../api/types/TestConditionRationaleCommonModel';

export const TestConditionRationaleCommonModel: core.serialization.Schema<
  TestConditionRationaleCommonModel.Raw,
  ElevenLabs.TestConditionRationaleCommonModel
> = testConditionRationaleCommonModelResponse;

export declare namespace TestConditionRationaleCommonModel {
  export interface Raw {
    messages?: string[] | null;
    summary?: string | null;
  }
}
