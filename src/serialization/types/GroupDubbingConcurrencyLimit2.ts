import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { groupDubbingConcurrencyLimit2 } from '../../api/types/GroupDubbingConcurrencyLimit2';

export const GroupDubbingConcurrencyLimit2: core.serialization.Schema<
  GroupDubbingConcurrencyLimit2.Raw,
  ElevenLabs.GroupDubbingConcurrencyLimit2
> = groupDubbingConcurrencyLimit2;

export declare namespace GroupDubbingConcurrencyLimit2 {
  export type Raw = 'unlimited';
}
