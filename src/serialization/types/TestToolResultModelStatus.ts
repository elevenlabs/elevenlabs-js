import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testToolResultModelStatus } from '../../api/types/TestToolResultModelStatus';

export const TestToolResultModelStatus: core.serialization.Schema<
  TestToolResultModelStatus.Raw,
  ElevenLabs.TestToolResultModelStatus
> = testToolResultModelStatus;

export declare namespace TestToolResultModelStatus {
  export type Raw = 'success';
}
