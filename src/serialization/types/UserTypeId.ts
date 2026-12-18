import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userTypeId } from '../../api/types/UserTypeId';

export const UserTypeId: core.serialization.Schema<UserTypeId.Raw, ElevenLabs.UserTypeId> =
  userTypeId;

export declare namespace UserTypeId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 99;
}
