import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { usageLimit2 } from '../../../../../../api/resources/workspace/resources/groups/types/UsageLimit2';

export const UsageLimit2: core.serialization.Schema<
  UsageLimit2.Raw,
  ElevenLabs.workspace.groups.UsageLimit2
> = usageLimit2;

export declare namespace UsageLimit2 {
  export type Raw = 'unlimited';
}
