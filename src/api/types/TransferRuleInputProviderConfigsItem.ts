import * as core from '../../core';
import {
  TwilioTransferInput as _TwilioTransferInput,
  twilioTransferInput,
} from './TwilioTransferInput';
import { SipTransferInput as _SipTransferInput, sipTransferInput } from './SipTransferInput';
import {
  ExotelTransferInput as _ExotelTransferInput,
  exotelTransferInput,
} from './ExotelTransferInput';

export type TransferRuleInputProviderConfigsItem =
  | TransferRuleInputProviderConfigsItem.Twilio
  | TransferRuleInputProviderConfigsItem.SipTrunk
  | TransferRuleInputProviderConfigsItem.Exotel;

export namespace TransferRuleInputProviderConfigsItem {
  export interface Twilio extends _TwilioTransferInput {
    type: 'twilio';
  }
  export interface SipTrunk extends _SipTransferInput {
    type: 'sip_trunk';
  }
  export interface Exotel extends _ExotelTransferInput {
    type: 'exotel';
  }
}

export const transferRuleInputProviderConfigsItem: core.serialization.Schema<
  any,
  TransferRuleInputProviderConfigsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  twilio: core.serialization.lazyObject(
    () => twilioTransferInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_trunk: core.serialization.lazyObject(
    () => sipTransferInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exotel: core.serialization.lazyObject(
    () => exotelTransferInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const transferRuleInputProviderConfigsItemResponse = transferRuleInputProviderConfigsItem;
export const transferRuleInputProviderConfigsItemRequest = transferRuleInputProviderConfigsItem;
