import * as core from '../../../../../../core';
import { SeatType, seatType } from '../../../../../types/SeatType';

export interface UpdateMemberRequest {
  /** Email of the target user. */
  email: string;
  /** Whether to lock or unlock the user account. */
  isLocked?: boolean;
  /** The workspace role of the user. This is deprecated, use `workspace_seat_type` instead. */
  workspaceRole?: SeatType;
  /** The workspace seat type */
  workspaceSeatType?: SeatType;
  /** When unlocking a user whose original seat type has no seats available but a basic seat is available, downgrade the user to a basic seat instead of failing. */
  allowDowngradeToBasicSeat?: boolean;
}
/**
 * zurg schema for the UpdateMemberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateMemberRequest: core.serialization.Schema<any, UpdateMemberRequest> =
  core.serialization.object({
    email: core.serialization.string(),
    isLocked: core.serialization.property('is_locked', core.serialization.boolean().optional()),
    workspaceRole: core.serialization.property(
      'workspace_role',
      core.serialization.lazy(() => seatType).optional(),
    ),
    workspaceSeatType: core.serialization.property(
      'workspace_seat_type',
      core.serialization.lazy(() => seatType).optional(),
    ),
    allowDowngradeToBasicSeat: core.serialization.property(
      'allow_downgrade_to_basic_seat',
      core.serialization.boolean().optional(),
    ),
  });
export const updateMemberRequestResponse = updateMemberRequest;
export const updateMemberRequestRequest = updateMemberRequest;
