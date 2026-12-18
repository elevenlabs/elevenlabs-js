import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateMemberRequestRequest,
  updateMemberRequestResponse,
} from '../../../../../../api/resources/workspace/resources/members/types/UpdateMemberRequest';
import type { SeatType } from '../../../../../types/SeatType';

export const UpdateMemberRequest: core.serialization.Schema<
  UpdateMemberRequest.Raw,
  ElevenLabs.workspace.members.UpdateMemberRequest
> = updateMemberRequestResponse;

export declare namespace UpdateMemberRequest {
  export interface Raw {
    email: string;
    is_locked?: boolean | null;
    workspace_role?: SeatType.Raw | null;
    workspace_seat_type?: SeatType.Raw | null;
    allow_downgrade_to_basic_seat?: boolean | null;
  }
}
