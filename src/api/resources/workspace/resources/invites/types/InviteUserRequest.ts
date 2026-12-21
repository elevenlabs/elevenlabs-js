import * as core from '../../../../../../core';
import { SeatType, seatType } from '../../../../../types/SeatType';

export interface InviteUserRequest {
  /** The email of the customer */
  email: string;
  /** The workspace permission of the user. This is deprecated, use `seat_type` instead. */
  workspacePermission?: string;
  /** The seat type of the user */
  seatType?: SeatType;
  /** The group ids of the user */
  groupIds?: string[];
  /** Monthly credit usage limit for the invitee. Omit or set to null for no custom cap. */
  usageLimit?: number;
}
/**
 * zurg schema for the InviteUserRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inviteUserRequest: core.serialization.Schema<any, InviteUserRequest> =
  core.serialization.object({
    email: core.serialization.string(),
    workspacePermission: core.serialization.property(
      'workspace_permission',
      core.serialization.string().optional(),
    ),
    seatType: core.serialization.property(
      'seat_type',
      core.serialization.lazy(() => seatType).optional(),
    ),
    groupIds: core.serialization.property(
      'group_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    usageLimit: core.serialization.property('usage_limit', core.serialization.number().optional()),
  });
export const inviteUserRequestResponse = inviteUserRequest;
export const inviteUserRequestRequest = inviteUserRequest;
