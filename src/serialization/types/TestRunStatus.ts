import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testRunStatus } from '../../api/types/TestRunStatus';

export const TestRunStatus: core.serialization.Schema<TestRunStatus.Raw, ElevenLabs.TestRunStatus> =
  testRunStatus;

export declare namespace TestRunStatus {
  export type Raw = 'pending' | 'passed' | 'failed' | 'cancelled';
}
