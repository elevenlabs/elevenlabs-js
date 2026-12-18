import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberAgentInfoRequest,
  phoneNumberAgentInfoResponse,
} from '../../api/types/PhoneNumberAgentInfo';

export const PhoneNumberAgentInfo: core.serialization.Schema<
  PhoneNumberAgentInfo.Raw,
  ElevenLabs.PhoneNumberAgentInfo
> = phoneNumberAgentInfoResponse;

export declare namespace PhoneNumberAgentInfo {
  export interface Raw {
    agent_id: string;
    agent_name: string;
    environment?: string | null;
    branch_id?: string | null;
  }
}
