import * as core from '../../core';

export const MockingStrategy = {
  All: 'all',
  Selected: 'selected',
  None: 'none',
} as const;

export type MockingStrategy = (typeof MockingStrategy)[keyof typeof MockingStrategy];

export const mockingStrategy: core.serialization.Schema<any, MockingStrategy> =
  core.serialization.enum_(['all', 'selected', 'none']);
