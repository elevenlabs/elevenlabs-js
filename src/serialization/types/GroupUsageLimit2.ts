import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupUsageLimit2 } from '../../api/types/GroupUsageLimit2';

export const GroupUsageLimit2: core.serialization.Schema<
  GroupUsageLimit2.Raw,
  ElevenLabs.GroupUsageLimit2
> = groupUsageLimit2;

export declare namespace GroupUsageLimit2 {
  export type Raw = 'unlimited';
}
