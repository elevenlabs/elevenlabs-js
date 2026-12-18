import * as core from '../../core';
import {
  TwilioTransferOutput as _TwilioTransferOutput,
  twilioTransferOutput,
} from './TwilioTransferOutput';
import { SipTransferOutput as _SipTransferOutput, sipTransferOutput } from './SipTransferOutput';
import {
  ExotelTransferOutput as _ExotelTransferOutput,
  exotelTransferOutput,
} from './ExotelTransferOutput';

export type TransferRuleOutputProviderConfigsItem =
  | TransferRuleOutputProviderConfigsItem.Twilio
  | TransferRuleOutputProviderConfigsItem.SipTrunk
  | TransferRuleOutputProviderConfigsItem.Exotel;

export namespace TransferRuleOutputProviderConfigsItem {
  export interface Twilio extends _TwilioTransferOutput {
    type: 'twilio';
  }
  export interface SipTrunk extends _SipTransferOutput {
    type: 'sip_trunk';
  }
  export interface Exotel extends _ExotelTransferOutput {
    type: 'exotel';
  }
}

export const transferRuleOutputProviderConfigsItem: core.serialization.Schema<
  any,
  TransferRuleOutputProviderConfigsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  twilio: core.serialization.lazyObject(
    () => twilioTransferOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_trunk: core.serialization.lazyObject(
    () => sipTransferOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exotel: core.serialization.lazyObject(
    () => exotelTransferOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const transferRuleOutputProviderConfigsItemResponse = transferRuleOutputProviderConfigsItem;
export const transferRuleOutputProviderConfigsItemRequest = transferRuleOutputProviderConfigsItem;
