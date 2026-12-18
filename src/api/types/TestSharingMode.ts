import * as core from '../../core';

export const TestSharingMode = {
  All: 'all',
  SharedWithMe: 'shared_with_me',
} as const;

export type TestSharingMode = (typeof TestSharingMode)[keyof typeof TestSharingMode];

export const testSharingMode: core.serialization.Schema<any, TestSharingMode> =
  core.serialization.enum_(['all', 'shared_with_me']);
