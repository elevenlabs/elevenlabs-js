import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  inviteUserRequestRequest,
  inviteUserRequestResponse,
} from '../../../../../../api/resources/workspace/resources/invites/types/InviteUserRequest';
import type { SeatType } from '../../../../../types/SeatType';

export const InviteUserRequest: core.serialization.Schema<
  InviteUserRequest.Raw,
  ElevenLabs.workspace.invites.InviteUserRequest
> = inviteUserRequestResponse;

export declare namespace InviteUserRequest {
  export interface Raw {
    email: string;
    workspace_permission?: string | null;
    seat_type?: SeatType.Raw | null;
    group_ids?: string[] | null;
    usage_limit?: number | null;
  }
}
