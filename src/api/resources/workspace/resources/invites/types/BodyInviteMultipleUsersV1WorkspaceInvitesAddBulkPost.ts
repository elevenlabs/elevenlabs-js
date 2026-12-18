import * as core from '../../../../../../core';
import { SeatType, seatType } from '../../../../../types/SeatType';

export interface BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost {
  /** The email of the customer */
  emails: string[];
  /** The seat type of the user */
  seatType?: SeatType;
  /** The group ids of the user */
  groupIds?: string[];
  /** Monthly credit usage limit for the invitee. Omit or set to null for no custom cap. */
  usageLimit?: number;
}
/**
 * zurg schema for the BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost: core.serialization.Schema<
  any,
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost
> = core.serialization.object({
  emails: core.serialization.list(core.serialization.string()),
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
export const bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse =
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost;
export const bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest =
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost;
