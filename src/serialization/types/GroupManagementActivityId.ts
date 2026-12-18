import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupManagementActivityId } from '../../api/types/GroupManagementActivityId';

export const GroupManagementActivityId: core.serialization.Schema<
  GroupManagementActivityId.Raw,
  ElevenLabs.GroupManagementActivityId
> = groupManagementActivityId;

export declare namespace GroupManagementActivityId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 99;
}
