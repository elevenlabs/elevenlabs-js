import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateAgentInfoRequestRequest,
  receptionUpdateAgentInfoRequestResponse,
} from '../../../../../../api/resources/reception/resources/businessProfile/types/ReceptionUpdateAgentInfoRequest';
import type { ToolCallSoundType } from '../../../../../types/ToolCallSoundType';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { ReceptionUpdateAgentInfoRequestCurrency } from './ReceptionUpdateAgentInfoRequestCurrency';
import type { CountryCode } from '../../../../../../api/types/CountryCode';

export const ReceptionUpdateAgentInfoRequest: core.serialization.Schema<
  ReceptionUpdateAgentInfoRequest.Raw,
  ElevenLabs.reception.businessProfile.ReceptionUpdateAgentInfoRequest
> = receptionUpdateAgentInfoRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateAgentInfoRequest.Raw,
  ElevenLabs.reception.businessProfile.ReceptionUpdateAgentInfoRequest
>;

export declare namespace ReceptionUpdateAgentInfoRequest {
  export interface Raw {
    business_name?: string | null;
    business_country?: CountryCode | null;
    business_description?: string | null;
    timezone?: string | null;
    currency?: ReceptionUpdateAgentInfoRequestCurrency.Raw | null;
    operating_hours?: WorkingHours.Raw | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
  }
}
