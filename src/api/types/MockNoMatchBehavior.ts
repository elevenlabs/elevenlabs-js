import * as core from '../../core';

export const MockNoMatchBehavior = {
  CallRealTool: 'call_real_tool',
  RaiseError: 'raise_error',
} as const;

export type MockNoMatchBehavior = (typeof MockNoMatchBehavior)[keyof typeof MockNoMatchBehavior];

export const mockNoMatchBehavior: core.serialization.Schema<any, MockNoMatchBehavior> =
  core.serialization.enum_(['call_real_tool', 'raise_error']);
