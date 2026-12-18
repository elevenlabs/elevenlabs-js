import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userModelRequest, userModelResponse } from '../../api/types/UserModel';
import type { UserTypeId } from './UserTypeId';

export const UserModel: core.serialization.Schema<UserModel.Raw, ElevenLabs.UserModel> =
  userModelResponse;

export declare namespace UserModel {
  export interface Raw {
    name?: string | null;
    uid?: string | null;
    type_id?: UserTypeId.Raw | null;
    type?: string | null;
    email_addr?: string | null;
    full_name?: string | null;
    domain?: string | null;
  }
}
