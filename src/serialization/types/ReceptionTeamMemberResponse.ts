import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionTeamMemberResponseRequest,
  receptionTeamMemberResponseResponse,
} from '../../api/types/ReceptionTeamMemberResponse';

export const ReceptionTeamMemberResponse: core.serialization.Schema<
  ReceptionTeamMemberResponse.Raw,
  ElevenLabs.ReceptionTeamMemberResponse
> = receptionTeamMemberResponseResponse;

export declare namespace ReceptionTeamMemberResponse {
  export interface Raw {
    user_id: string;
    email: string;
    first_name?: string | null;
    is_owner: boolean;
    is_admin: boolean;
    picture_url?: string | null;
    is_suspended?: boolean | null;
  }
}
