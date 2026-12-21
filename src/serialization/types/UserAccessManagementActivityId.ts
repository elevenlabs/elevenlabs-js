import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userAccessManagementActivityId } from '../../api/types/UserAccessManagementActivityId';

export const UserAccessManagementActivityId: core.serialization.Schema<
  UserAccessManagementActivityId.Raw,
  ElevenLabs.UserAccessManagementActivityId
> = userAccessManagementActivityId;

export declare namespace UserAccessManagementActivityId {
  export type Raw = 0 | 1 | 2 | 99;
}
