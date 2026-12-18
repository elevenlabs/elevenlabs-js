import * as core from '../../core';
import { SeatType, seatType } from './SeatType';

export interface ReceptionTeamInviteResponse {
  /** The invited email address. */
  email: string;
  /** Seat types for workspace members. */
  seatType: SeatType;
  /** Email address of the member who sent the invite, if known. */
  invitingUserEmail?: string;
  /** When the invite was sent, as a Unix timestamp in seconds. */
  createdAtUnix?: number;
}
/**
 * zurg schema for the ReceptionTeamInviteResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionTeamInviteResponse: core.serialization.Schema<
  any,
  ReceptionTeamInviteResponse
> = core.serialization.object({
  email: core.serialization.string(),
  seatType: core.serialization.property(
    'seat_type',
    core.serialization.lazy(() => seatType),
  ),
  invitingUserEmail: core.serialization.property(
    'inviting_user_email',
    core.serialization.string().optional(),
  ),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
});
export const receptionTeamInviteResponseResponse = receptionTeamInviteResponse;
export const receptionTeamInviteResponseRequest = receptionTeamInviteResponse;
