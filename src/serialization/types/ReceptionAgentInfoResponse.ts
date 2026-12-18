import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionAgentInfoResponseRequest,
  receptionAgentInfoResponseResponse,
} from '../../api/types/ReceptionAgentInfoResponse';
import type { ReceptionAgentInfoResponseCurrency } from './ReceptionAgentInfoResponseCurrency';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { WorkingHours } from './WorkingHours';
import type { WorkspaceNow } from './WorkspaceNow';
import type { CountryCode } from '../../api/types/CountryCode';

export const ReceptionAgentInfoResponse: core.serialization.Schema<
  ReceptionAgentInfoResponse.Raw,
  ElevenLabs.ReceptionAgentInfoResponse
> = receptionAgentInfoResponseResponse;

export declare namespace ReceptionAgentInfoResponse {
  export interface Raw {
    business_name?: string | null;
    business_country?: CountryCode | null;
    business_description?: string | null;
    timezone?: string | null;
    currency?: ReceptionAgentInfoResponseCurrency.Raw | null;
    operating_hours?: WorkingHours.Raw | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
    id: string;
    created_at_unix: number;
    updated_at_unix: number;
    workspace_now?: WorkspaceNow.Raw | null;
  }
}
