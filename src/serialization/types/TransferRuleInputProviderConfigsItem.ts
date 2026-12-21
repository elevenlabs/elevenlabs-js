import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferRuleInputProviderConfigsItemRequest,
  transferRuleInputProviderConfigsItemResponse,
} from '../../api/types/TransferRuleInputProviderConfigsItem';
import type { ExotelTransferInput as _ExotelTransferInput } from './ExotelTransferInput';
import type { SipTransferInput as _SipTransferInput } from './SipTransferInput';
import type { TwilioTransferInput as _TwilioTransferInput } from './TwilioTransferInput';

export const TransferRuleInputProviderConfigsItem: core.serialization.Schema<
  TransferRuleInputProviderConfigsItem.Raw,
  ElevenLabs.TransferRuleInputProviderConfigsItem
> = transferRuleInputProviderConfigsItemResponse;

export declare namespace TransferRuleInputProviderConfigsItem {
  export type Raw =
    | TransferRuleInputProviderConfigsItem.Twilio
    | TransferRuleInputProviderConfigsItem.SipTrunk
    | TransferRuleInputProviderConfigsItem.Exotel;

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
