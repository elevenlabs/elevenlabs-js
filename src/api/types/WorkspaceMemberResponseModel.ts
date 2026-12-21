import * as core from '../../core';
import { SeatType, seatType } from './SeatType';

/**
 * Public workspace member fields exposed via GET /v1/workspace/members.
 */
export interface WorkspaceMemberResponseModel {
  /** The user ID of the workspace member. */
  userId: string;
  /** The email address of the workspace member. */
  email: string;
  /** The first name of the workspace member, if available. */
  firstName?: string;
  /** The seat type (role) of the workspace member. */
  seatType?: SeatType;
  /** Whether the member is the workspace owner. */
  isOwner: boolean;
  /** Whether the member's account is locked in this workspace. */
  isLocked: boolean;
}
/**
 * zurg schema for the WorkspaceMemberResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceMemberResponseModel: core.serialization.Schema<
  any,
  WorkspaceMemberResponseModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  email: core.serialization.string(),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  seatType: core.serialization.property(
    'seat_type',
    core.serialization.lazy(() => seatType).optional(),
  ),
  isOwner: core.serialization.property('is_owner', core.serialization.boolean()),
  isLocked: core.serialization.property('is_locked', core.serialization.boolean()),
});
export const workspaceMemberResponseModelResponse = workspaceMemberResponseModel;
export const workspaceMemberResponseModelRequest = workspaceMemberResponseModel;
