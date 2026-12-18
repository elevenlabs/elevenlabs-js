import * as core from '../../core';

export const DependentAvailableMcpServerIdentifierAccessLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type DependentAvailableMcpServerIdentifierAccessLevel =
  (typeof DependentAvailableMcpServerIdentifierAccessLevel)[keyof typeof DependentAvailableMcpServerIdentifierAccessLevel];

export const dependentAvailableMcpServerIdentifierAccessLevel: core.serialization.Schema<
  any,
  DependentAvailableMcpServerIdentifierAccessLevel
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
