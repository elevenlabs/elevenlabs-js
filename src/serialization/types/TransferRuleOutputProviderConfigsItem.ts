import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferRuleOutputProviderConfigsItemRequest,
  transferRuleOutputProviderConfigsItemResponse,
} from '../../api/types/TransferRuleOutputProviderConfigsItem';
import type { ExotelTransferOutput as _ExotelTransferOutput } from './ExotelTransferOutput';
import type { SipTransferOutput as _SipTransferOutput } from './SipTransferOutput';
import type { TwilioTransferOutput as _TwilioTransferOutput } from './TwilioTransferOutput';

export const TransferRuleOutputProviderConfigsItem: core.serialization.Schema<
  TransferRuleOutputProviderConfigsItem.Raw,
  ElevenLabs.TransferRuleOutputProviderConfigsItem
> = transferRuleOutputProviderConfigsItemResponse;

export declare namespace TransferRuleOutputProviderConfigsItem {
  export type Raw =
    | TransferRuleOutputProviderConfigsItem.Twilio
    | TransferRuleOutputProviderConfigsItem.SipTrunk
    | TransferRuleOutputProviderConfigsItem.Exotel;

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
