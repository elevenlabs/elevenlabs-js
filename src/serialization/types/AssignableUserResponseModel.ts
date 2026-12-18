import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  assignableUserResponseModelRequest,
  assignableUserResponseModelResponse,
} from '../../api/types/AssignableUserResponseModel';

export const AssignableUserResponseModel: core.serialization.Schema<
  AssignableUserResponseModel.Raw,
  ElevenLabs.AssignableUserResponseModel
> = assignableUserResponseModelResponse;

export declare namespace AssignableUserResponseModel {
  export interface Raw {
    user_id: string;
    email: string;
    first_name: string | null;
    is_service_account: boolean;
    has_access: boolean;
  }
}
