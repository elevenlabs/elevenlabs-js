import * as core from '../../core';

export const TestRunMetadataTestType = {
  Llm: 'llm',
  ToolCall: 'tool_call',
  Simulation: 'simulation',
} as const;

export type TestRunMetadataTestType =
  (typeof TestRunMetadataTestType)[keyof typeof TestRunMetadataTestType];

export const testRunMetadataTestType: core.serialization.Schema<any, TestRunMetadataTestType> =
  core.serialization.enum_(['llm', 'tool_call', 'simulation']);
