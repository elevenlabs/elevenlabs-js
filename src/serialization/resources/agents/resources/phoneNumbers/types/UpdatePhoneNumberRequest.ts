import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updatePhoneNumberRequestRequest,
  updatePhoneNumberRequestResponse,
} from '../../../../../../api/resources/agents/resources/phoneNumbers/types/UpdatePhoneNumberRequest';
import type { InboundSipTrunkConfigRequestModel } from '../../../../../types/InboundSipTrunkConfigRequestModel';
import type { LivekitStackType } from '../../../../../types/LivekitStackType';
import type { OutboundSipTrunkConfigRequestModel } from '../../../../../types/OutboundSipTrunkConfigRequestModel';

export const UpdatePhoneNumberRequest: core.serialization.Schema<
  UpdatePhoneNumberRequest.Raw,
  ElevenLabs.agents.phoneNumbers.UpdatePhoneNumberRequest
> = updatePhoneNumberRequestResponse;

export declare namespace UpdatePhoneNumberRequest {
  export interface Raw {
    agent_id?: string | null;
    label?: string | null;
    inbound_trunk_config?: InboundSipTrunkConfigRequestModel.Raw | null;
    outbound_trunk_config?: OutboundSipTrunkConfigRequestModel.Raw | null;
    livekit_stack?: LivekitStackType.Raw | null;
    store_sip_messages?: boolean | null;
    environment?: string | null;
    branch_id?: string | null;
  }
}
