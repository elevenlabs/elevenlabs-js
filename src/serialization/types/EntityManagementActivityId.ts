import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { entityManagementActivityId } from '../../api/types/EntityManagementActivityId';

export const EntityManagementActivityId: core.serialization.Schema<
  EntityManagementActivityId.Raw,
  ElevenLabs.EntityManagementActivityId
> = entityManagementActivityId;

export declare namespace EntityManagementActivityId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 99;
}
