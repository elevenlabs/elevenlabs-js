import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelOutputProviderConfigsItemRequest,
  workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';
import type { ExotelTransferOutput as _ExotelTransferOutput } from './ExotelTransferOutput';
import type { SipTransferOutput as _SipTransferOutput } from './SipTransferOutput';
import type { TwilioTransferOutput as _TwilioTransferOutput } from './TwilioTransferOutput';

export const WorkflowPhoneNumberNodeModelOutputProviderConfigsItem: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputProviderConfigsItem
> = workflowPhoneNumberNodeModelOutputProviderConfigsItemResponse;

export declare namespace WorkflowPhoneNumberNodeModelOutputProviderConfigsItem {
  export type Raw =
    | WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.Twilio
    | WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.SipTrunk
    | WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.Exotel;

  export interface Twilio extends _TwilioTransferOutput.Raw {
    type: 'twilio';
  }
  export interface SipTrunk extends _SipTransferOutput.Raw {
    type: 'sip_trunk';
  }
  export interface Exotel extends _ExotelTransferOutput.Raw {
    type: 'exotel';
  }
}
