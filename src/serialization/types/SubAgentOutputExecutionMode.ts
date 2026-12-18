import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subAgentOutputExecutionMode } from '../../api/types/SubAgentOutputExecutionMode';

export const SubAgentOutputExecutionMode: core.serialization.Schema<
  SubAgentOutputExecutionMode.Raw,
  ElevenLabs.SubAgentOutputExecutionMode
> = subAgentOutputExecutionMode;

export declare namespace SubAgentOutputExecutionMode {
  export type Raw = 'immediate' | 'async';
}
