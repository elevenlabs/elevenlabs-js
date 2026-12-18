import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createSipTrunkPhoneNumberRequestRequest,
  createSipTrunkPhoneNumberRequestResponse,
} from '../../api/types/CreateSipTrunkPhoneNumberRequest';
import type { InboundSipTrunkConfigRequestModel } from './InboundSipTrunkConfigRequestModel';
import type { OutboundSipTrunkConfigRequestModel } from './OutboundSipTrunkConfigRequestModel';

export const CreateSipTrunkPhoneNumberRequest: core.serialization.Schema<
  CreateSipTrunkPhoneNumberRequest.Raw,
  ElevenLabs.CreateSipTrunkPhoneNumberRequest
> = createSipTrunkPhoneNumberRequestResponse;

export declare namespace CreateSipTrunkPhoneNumberRequest {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    agent_id?: string | null;
    inbound_trunk_config?: InboundSipTrunkConfigRequestModel.Raw | null;
    outbound_trunk_config?: OutboundSipTrunkConfigRequestModel.Raw | null;
  }
}
