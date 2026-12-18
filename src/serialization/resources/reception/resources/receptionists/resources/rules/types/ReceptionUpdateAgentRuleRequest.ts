import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionUpdateAgentRuleRequestRequest,
  receptionUpdateAgentRuleRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/rules/types/ReceptionUpdateAgentRuleRequest';
import type { RulePriority } from '../../../../../../../types/RulePriority';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionUpdateAgentRuleRequest: core.serialization.Schema<
  ReceptionUpdateAgentRuleRequest.Raw,
  ElevenLabs.reception.receptionists.rules.ReceptionUpdateAgentRuleRequest
> = receptionUpdateAgentRuleRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateAgentRuleRequest.Raw,
  ElevenLabs.reception.receptionists.rules.ReceptionUpdateAgentRuleRequest
>;

export declare namespace ReceptionUpdateAgentRuleRequest {
  export interface Raw {
    title: StrippedStr;
    description: StrippedStr;
    priority?: RulePriority.Raw | null;
  }
}
