import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceMemberResponseModelRequest,
  workspaceMemberResponseModelResponse,
} from '../../api/types/WorkspaceMemberResponseModel';
import type { SeatType } from './SeatType';

export const WorkspaceMemberResponseModel: core.serialization.Schema<
  WorkspaceMemberResponseModel.Raw,
  ElevenLabs.WorkspaceMemberResponseModel
> = workspaceMemberResponseModelResponse;

export declare namespace WorkspaceMemberResponseModel {
  export interface Raw {
    user_id: string;
    email: string;
    first_name: string | null;
    seat_type: SeatType.Raw | null;
    is_owner: boolean;
    is_locked: boolean;
  }
}
