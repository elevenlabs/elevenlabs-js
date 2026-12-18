import * as core from '../../core';

export const DependentAvailableAgentIdentifierAccessLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type DependentAvailableAgentIdentifierAccessLevel =
  (typeof DependentAvailableAgentIdentifierAccessLevel)[keyof typeof DependentAvailableAgentIdentifierAccessLevel];

export const dependentAvailableAgentIdentifierAccessLevel: core.serialization.Schema<
  any,
  DependentAvailableAgentIdentifierAccessLevel
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
