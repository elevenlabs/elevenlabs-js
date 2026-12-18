import * as core from '../../core';

export const TestRunStatus = {
  Pending: 'pending',
  Passed: 'passed',
  Failed: 'failed',
  Cancelled: 'cancelled',
} as const;

export type TestRunStatus = (typeof TestRunStatus)[keyof typeof TestRunStatus];

export const testRunStatus: core.serialization.Schema<any, TestRunStatus> =
  core.serialization.enum_(['pending', 'passed', 'failed', 'cancelled']);
