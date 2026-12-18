import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateCustomerFacingAgentRequestRequest,
  receptionUpdateCustomerFacingAgentRequestResponse,
} from '../../../../../../api/resources/reception/resources/receptionists/types/ReceptionUpdateCustomerFacingAgentRequest';
import type { ReceptionCustomerFacingConfigPatch } from '../../../../../types/ReceptionCustomerFacingConfigPatch';
import type { ReceptionWidgetAppearance } from '../../../../../types/ReceptionWidgetAppearance';

export const ReceptionUpdateCustomerFacingAgentRequest: core.serialization.Schema<
  ReceptionUpdateCustomerFacingAgentRequest.Raw,
  ElevenLabs.reception.receptionists.ReceptionUpdateCustomerFacingAgentRequest
> = receptionUpdateCustomerFacingAgentRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateCustomerFacingAgentRequest.Raw,
  ElevenLabs.reception.receptionists.ReceptionUpdateCustomerFacingAgentRequest
>;

export declare namespace ReceptionUpdateCustomerFacingAgentRequest {
  export interface Raw {
    config?: ReceptionCustomerFacingConfigPatch.Raw | null;
    name?: string | null;
    widget?: ReceptionWidgetAppearance.Raw | null;
  }
}
