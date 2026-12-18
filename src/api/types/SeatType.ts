import * as core from '../../core';

export const SeatType = {
  WorkspaceAdmin: 'workspace_admin',
  WorkspaceMember: 'workspace_member',
  WorkspaceLiteMember: 'workspace_lite_member',
} as const;

export type SeatType = (typeof SeatType)[keyof typeof SeatType];

export const seatType: core.serialization.Schema<any, SeatType> = core.serialization.enum_([
  'workspace_admin',
  'workspace_member',
  'workspace_lite_member',
]);
