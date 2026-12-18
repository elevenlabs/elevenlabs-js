import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionTeamInviteResponseRequest,
  receptionTeamInviteResponseResponse,
} from '../../api/types/ReceptionTeamInviteResponse';
import type { SeatType } from './SeatType';

export const ReceptionTeamInviteResponse: core.serialization.Schema<
  ReceptionTeamInviteResponse.Raw,
  ElevenLabs.ReceptionTeamInviteResponse
> = receptionTeamInviteResponseResponse;

export declare namespace ReceptionTeamInviteResponse {
  export interface Raw {
    email: string;
    seat_type: SeatType.Raw;
    inviting_user_email?: string | null;
    created_at_unix?: number | null;
  }
}
