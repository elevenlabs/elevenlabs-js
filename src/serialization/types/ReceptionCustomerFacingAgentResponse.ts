import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionCustomerFacingAgentResponseRequest,
  receptionCustomerFacingAgentResponseResponse,
} from '../../api/types/ReceptionCustomerFacingAgentResponse';
import type { ReceptionCustomerFacingAgentDeactivationReason } from './ReceptionCustomerFacingAgentDeactivationReason';
import type { ReceptionCustomerFacingConfigOutput } from './ReceptionCustomerFacingConfigOutput';
import type { ReceptionWidgetAppearance } from './ReceptionWidgetAppearance';

export const ReceptionCustomerFacingAgentResponse: core.serialization.Schema<
  ReceptionCustomerFacingAgentResponse.Raw,
  ElevenLabs.ReceptionCustomerFacingAgentResponse
> = receptionCustomerFacingAgentResponseResponse;

export declare namespace ReceptionCustomerFacingAgentResponse {
  export interface Raw {
    agent_id?: string | null;
    config?: ReceptionCustomerFacingConfigOutput.Raw | null;
    deactivated_at_unix?: number | null;
    deactivation_reason?: ReceptionCustomerFacingAgentDeactivationReason.Raw | null;
    name?: string | null;
    agent_exists?: boolean | null;
    is_transfer_allowed?: boolean | null;
    widget?: ReceptionWidgetAppearance.Raw | null;
    is_active?: boolean | null;
  }
}
