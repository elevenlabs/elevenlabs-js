import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentRuleRequest, agentRuleResponse } from '../../api/types/AgentRule';
import type { RulePriority } from './RulePriority';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const AgentRule: core.serialization.Schema<AgentRule.Raw, ElevenLabs.AgentRule> =
  agentRuleResponse;

export declare namespace AgentRule {
  export interface Raw {
    title: StrippedStr;
    description: StrippedStr;
    priority?: RulePriority.Raw | null;
    id?: string | null;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
