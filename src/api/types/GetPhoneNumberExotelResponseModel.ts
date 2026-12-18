import * as core from '../../core';
import { PhoneNumberAgentInfo, phoneNumberAgentInfo } from './PhoneNumberAgentInfo';

export interface GetPhoneNumberExotelResponseModel {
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
}
/**
 * zurg schema for the GetPhoneNumberExotelResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPhoneNumberExotelResponseModel: core.serialization.Schema<
  any,
  GetPhoneNumberExotelResponseModel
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
});
export const getPhoneNumberExotelResponseModelResponse = getPhoneNumberExotelResponseModel;
export const getPhoneNumberExotelResponseModelRequest = getPhoneNumberExotelResponseModel;
