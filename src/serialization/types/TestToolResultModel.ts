import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  testToolResultModelRequest,
  testToolResultModelResponse,
} from '../../api/types/TestToolResultModel';
import type { TestToolResultModelStatus } from './TestToolResultModelStatus';

export const TestToolResultModel: core.serialization.Schema<
  TestToolResultModel.Raw,
  ElevenLabs.TestToolResultModel
> = testToolResultModelResponse;

export declare namespace TestToolResultModel {
  export interface Raw {
    status?: TestToolResultModelStatus.Raw | null;
    reason?: string | null;
    to_agent?: string | null;
    to_node?: string | null;
  }
}
