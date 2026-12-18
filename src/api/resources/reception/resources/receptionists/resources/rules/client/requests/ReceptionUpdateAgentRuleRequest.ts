import { StrippedStr } from '../../../../../../../../types/StrippedStr';
import { RulePriority, rulePriority } from '../../../../../../../../types/RulePriority';

export interface ReceptionUpdateAgentRuleRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  title: StrippedStr;
  description: StrippedStr;
  /** How strictly the receptionist follows a rule. */
  priority?: RulePriority;
}
