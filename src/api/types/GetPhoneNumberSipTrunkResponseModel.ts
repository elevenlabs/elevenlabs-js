import * as core from '../../core';
import { PhoneNumberAgentInfo, phoneNumberAgentInfo } from './PhoneNumberAgentInfo';
import {
  GetPhoneNumberOutboundSipTrunkConfigResponseModel,
  getPhoneNumberOutboundSipTrunkConfigResponseModel,
} from './GetPhoneNumberOutboundSipTrunkConfigResponseModel';
import {
  GetPhoneNumberInboundSipTrunkConfigResponseModel,
  getPhoneNumberInboundSipTrunkConfigResponseModel,
} from './GetPhoneNumberInboundSipTrunkConfigResponseModel';
import { LivekitStackType, livekitStackType } from './LivekitStackType';

export interface GetPhoneNumberSipTrunkResponseModel {
  /** Phone number */
  phoneNumber: string;
  /** Label for the phone number */
  label: string;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports inbound calls */
  supportsInbound?: boolean;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports outbound calls */
  supportsOutbound?: boolean;
  /** The ID of the phone number */
  phoneNumberId: string;
  /** The agent that is assigned to the phone number */
  assignedAgent?: PhoneNumberAgentInfo;
  providerConfig?: GetPhoneNumberOutboundSipTrunkConfigResponseModel;
  /** Configuration of the Outbound SIP trunk - if configured. */
  outboundTrunk?: GetPhoneNumberOutboundSipTrunkConfigResponseModel;
  /** Configuration of the Inbound SIP trunk - if configured. */
  inboundTrunk?: GetPhoneNumberInboundSipTrunkConfigResponseModel;
  livekitStack: LivekitStackType;
  /** Whether to store SIP messages for this phone number. */
  storeSipMessages?: boolean;
}
/**
 * zurg schema for the GetPhoneNumberSipTrunkResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPhoneNumberSipTrunkResponseModel: core.serialization.Schema<
  any,
  GetPhoneNumberSipTrunkResponseModel
> = core.serialization.object({
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  label: core.serialization.string(),
  supportsInbound: core.serialization.property(
    'supports_inbound',
    core.serialization.boolean().optional(),
  ),
  supportsOutbound: core.serialization.property(
    'supports_outbound',
    core.serialization.boolean().optional(),
  ),
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
  assignedAgent: core.serialization.property(
    'assigned_agent',
    core.serialization.lazy(() => phoneNumberAgentInfo).optional(),
  ),
  providerConfig: core.serialization.property(
    'provider_config',
    core.serialization.lazy(() => getPhoneNumberOutboundSipTrunkConfigResponseModel).optional(),
  ),
  outboundTrunk: core.serialization.property(
    'outbound_trunk',
    core.serialization.lazy(() => getPhoneNumberOutboundSipTrunkConfigResponseModel).optional(),
  ),
  inboundTrunk: core.serialization.property(
    'inbound_trunk',
    core.serialization.lazy(() => getPhoneNumberInboundSipTrunkConfigResponseModel).optional(),
  ),
  livekitStack: core.serialization.property(
    'livekit_stack',
    core.serialization.lazy(() => livekitStackType),
  ),
  storeSipMessages: core.serialization.property(
    'store_sip_messages',
    core.serialization.boolean().optional(),
  ),
});
export const getPhoneNumberSipTrunkResponseModelResponse = getPhoneNumberSipTrunkResponseModel;
export const getPhoneNumberSipTrunkResponseModelRequest = getPhoneNumberSipTrunkResponseModel;
