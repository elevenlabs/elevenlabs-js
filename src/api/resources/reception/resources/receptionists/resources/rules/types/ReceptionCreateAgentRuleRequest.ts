import * as core from '../../../../../../../../core';
import { RulePriority, rulePriority } from '../../../../../../../types/RulePriority';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { ReceptionCreateAgentRuleRequest } from '../client/requests/ReceptionCreateAgentRuleRequest';

/**
 * Request model for creating a new agent rule.
 */
export type { ReceptionCreateAgentRuleRequest };
/**
 * zurg schema for the ReceptionCreateAgentRuleRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCreateAgentRuleRequest = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string(),
  priority: core.serialization.lazy(() => rulePriority).optional(),
});
export const receptionCreateAgentRuleRequestResponse = receptionCreateAgentRuleRequest;
export const receptionCreateAgentRuleRequestRequest = receptionCreateAgentRuleRequest;
