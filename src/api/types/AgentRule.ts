import * as core from '../../core';
import { RulePriority, rulePriority } from './RulePriority';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A single behavioral rule for the agent.
 */
export interface AgentRule {
  title: StrippedStr;
  description: StrippedStr;
  /** How strictly the receptionist follows a rule. */
  priority?: RulePriority;
  /** ID of the rule. */
  id?: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** When the rule was last edited, as a Unix timestamp in seconds; unset until its first edit. */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the AgentRule model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentRule: core.serialization.Schema<any, AgentRule> = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string(),
  priority: core.serialization.lazy(() => rulePriority).optional(),
  id: core.serialization.string().optional(),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
  updatedAtUnix: core.serialization.property(
    'updated_at_unix',
    core.serialization.number().optional(),
  ),
});
export const agentRuleResponse = agentRule;
export const agentRuleRequest = agentRule;
