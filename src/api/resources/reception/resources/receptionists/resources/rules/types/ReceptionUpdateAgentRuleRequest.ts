import * as core from '../../../../../../../../core';
import { RulePriority, rulePriority } from '../../../../../../../types/RulePriority';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { ReceptionUpdateAgentRuleRequest } from '../client/requests/ReceptionUpdateAgentRuleRequest';

/**
 * Request model for updating an existing agent rule.
 */
export type { ReceptionUpdateAgentRuleRequest };
/**
 * zurg schema for the ReceptionUpdateAgentRuleRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateAgentRuleRequest = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string(),
  priority: core.serialization.lazy(() => rulePriority).optional(),
});
export const receptionUpdateAgentRuleRequestResponse = receptionUpdateAgentRuleRequest;
export const receptionUpdateAgentRuleRequestRequest = receptionUpdateAgentRuleRequest;
