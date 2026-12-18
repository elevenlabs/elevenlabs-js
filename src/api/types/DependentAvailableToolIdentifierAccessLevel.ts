import * as core from '../../core';

export const DependentAvailableToolIdentifierAccessLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type DependentAvailableToolIdentifierAccessLevel =
  (typeof DependentAvailableToolIdentifierAccessLevel)[keyof typeof DependentAvailableToolIdentifierAccessLevel];

export const dependentAvailableToolIdentifierAccessLevel: core.serialization.Schema<
  any,
  DependentAvailableToolIdentifierAccessLevel
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
