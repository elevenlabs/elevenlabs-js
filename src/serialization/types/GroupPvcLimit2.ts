import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupPvcLimit2 } from '../../api/types/GroupPvcLimit2';

export const GroupPvcLimit2: core.serialization.Schema<
  GroupPvcLimit2.Raw,
  ElevenLabs.GroupPvcLimit2
> = groupPvcLimit2;

export declare namespace GroupPvcLimit2 {
  export type Raw = 'unlimited';
}
