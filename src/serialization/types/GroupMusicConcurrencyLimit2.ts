import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupMusicConcurrencyLimit2 } from '../../api/types/GroupMusicConcurrencyLimit2';

export const GroupMusicConcurrencyLimit2: core.serialization.Schema<
  GroupMusicConcurrencyLimit2.Raw,
  ElevenLabs.GroupMusicConcurrencyLimit2
> = groupMusicConcurrencyLimit2;

export declare namespace GroupMusicConcurrencyLimit2 {
  export type Raw = 'unlimited';
}
