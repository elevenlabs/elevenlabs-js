import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionCreateAgentRuleRequestRequest,
  receptionCreateAgentRuleRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/rules/types/ReceptionCreateAgentRuleRequest';
import type { RulePriority } from '../../../../../../../types/RulePriority';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionCreateAgentRuleRequest: core.serialization.Schema<
  ReceptionCreateAgentRuleRequest.Raw,
  ElevenLabs.reception.receptionists.rules.ReceptionCreateAgentRuleRequest
> = receptionCreateAgentRuleRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateAgentRuleRequest.Raw,
  ElevenLabs.reception.receptionists.rules.ReceptionCreateAgentRuleRequest
>;

export declare namespace ReceptionCreateAgentRuleRequest {
  export interface Raw {
    title: StrippedStr;
    description: StrippedStr;
    priority?: RulePriority.Raw | null;
  }
}
