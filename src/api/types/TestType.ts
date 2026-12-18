import * as core from '../../core';

export const TestType = {
  Llm: 'llm',
  Tool: 'tool',
  Simulation: 'simulation',
  Folder: 'folder',
} as const;

export type TestType = (typeof TestType)[keyof typeof TestType];

export const testType: core.serialization.Schema<any, TestType> = core.serialization.enum_([
  'llm',
  'tool',
  'simulation',
  'folder',
]);
