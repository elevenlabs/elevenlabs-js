import * as core from '../../core';
import {
  InboundSipTrunkConfigRequestModel,
  inboundSipTrunkConfigRequestModel,
} from './InboundSipTrunkConfigRequestModel';
import {
  OutboundSipTrunkConfigRequestModel,
  outboundSipTrunkConfigRequestModel,
} from './OutboundSipTrunkConfigRequestModel';

export interface CreateSipTrunkPhoneNumberRequest {
  /** Phone number */
  phoneNumber: string;
  /** Label for the phone number */
  label: string;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports inbound calls */
  supportsInbound?: boolean;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports outbound calls */
  supportsOutbound?: boolean;
  /** Agent ID to assign the phone number to */
  agentId?: string;
  inboundTrunkConfig?: InboundSipTrunkConfigRequestModel;
  outboundTrunkConfig?: OutboundSipTrunkConfigRequestModel;
}
/**
 * zurg schema for the CreateSipTrunkPhoneNumberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createSipTrunkPhoneNumberRequest: core.serialization.Schema<
  any,
  CreateSipTrunkPhoneNumberRequest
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
  agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  inboundTrunkConfig: core.serialization.property(
    'inbound_trunk_config',
    core.serialization.lazy(() => inboundSipTrunkConfigRequestModel).optional(),
  ),
  outboundTrunkConfig: core.serialization.property(
    'outbound_trunk_config',
    core.serialization.lazy(() => outboundSipTrunkConfigRequestModel).optional(),
  ),
});
export const createSipTrunkPhoneNumberRequestResponse = createSipTrunkPhoneNumberRequest;
export const createSipTrunkPhoneNumberRequestRequest = createSipTrunkPhoneNumberRequest;
