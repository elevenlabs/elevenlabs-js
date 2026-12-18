import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelInputProviderConfigsItemRequest,
  workflowPhoneNumberNodeModelInputProviderConfigsItemResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelInputProviderConfigsItem';
import type { ExotelTransferInput as _ExotelTransferInput } from './ExotelTransferInput';
import type { SipTransferInput as _SipTransferInput } from './SipTransferInput';
import type { TwilioTransferInput as _TwilioTransferInput } from './TwilioTransferInput';

export const WorkflowPhoneNumberNodeModelInputProviderConfigsItem: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInputProviderConfigsItem.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInputProviderConfigsItem
> = workflowPhoneNumberNodeModelInputProviderConfigsItemResponse;

export declare namespace WorkflowPhoneNumberNodeModelInputProviderConfigsItem {
  export type Raw =
    | WorkflowPhoneNumberNodeModelInputProviderConfigsItem.Twilio
    | WorkflowPhoneNumberNodeModelInputProviderConfigsItem.SipTrunk
    | WorkflowPhoneNumberNodeModelInputProviderConfigsItem.Exotel;

  export interface Twilio extends _TwilioTransferInput.Raw {
    type: 'twilio';
  }
  export interface SipTrunk extends _SipTransferInput.Raw {
    type: 'sip_trunk';
  }
  export interface Exotel extends _ExotelTransferInput.Raw {
    type: 'exotel';
  }
}
