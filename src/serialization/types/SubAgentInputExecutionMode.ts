import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subAgentInputExecutionMode } from '../../api/types/SubAgentInputExecutionMode';

export const SubAgentInputExecutionMode: core.serialization.Schema<
  SubAgentInputExecutionMode.Raw,
  ElevenLabs.SubAgentInputExecutionMode
> = subAgentInputExecutionMode;

export declare namespace SubAgentInputExecutionMode {
  export type Raw = 'immediate' | 'async';
}
