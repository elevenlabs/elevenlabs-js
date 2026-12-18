import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupConcurrencyLimit2 } from '../../api/types/GroupConcurrencyLimit2';

export const GroupConcurrencyLimit2: core.serialization.Schema<
  GroupConcurrencyLimit2.Raw,
  ElevenLabs.GroupConcurrencyLimit2
> = groupConcurrencyLimit2;

export declare namespace GroupConcurrencyLimit2 {
  export type Raw = 'unlimited';
}
