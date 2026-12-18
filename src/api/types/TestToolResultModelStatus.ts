import * as core from '../../core';

export const TestToolResultModelStatus = {
  Success: 'success',
} as const;

export type TestToolResultModelStatus =
  (typeof TestToolResultModelStatus)[keyof typeof TestToolResultModelStatus];

export const testToolResultModelStatus: core.serialization.Schema<any, TestToolResultModelStatus> =
  core.serialization.stringLiteral('success');
