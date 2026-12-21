import * as core from '../../../../../../core';
import {
  ReceptionUpdateAgentInfoRequestCurrency,
  receptionUpdateAgentInfoRequestCurrency,
} from './ReceptionUpdateAgentInfoRequestCurrency';
import { WorkingHours, workingHours } from '../../../../../types/WorkingHours';
import { ToolCallSoundType, toolCallSoundType } from '../../../../../types/ToolCallSoundType';
import { CountryCode } from '../../../../../types/CountryCode';
import { ReceptionUpdateAgentInfoRequest } from '../client/requests/ReceptionUpdateAgentInfoRequest';

/**
 * Fields to change on the business profile.
 */
export type { ReceptionUpdateAgentInfoRequest };
/**
 * zurg schema for the ReceptionUpdateAgentInfoRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateAgentInfoRequest = core.serialization.object({
  businessName: core.serialization.property(
    'business_name',
    core.serialization.string().optional(),
  ),
  businessCountry: core.serialization.property(
    'business_country',
    core.serialization.string().optional(),
  ),
  businessDescription: core.serialization.property(
    'business_description',
    core.serialization.string().optional(),
  ),
  timezone: core.serialization.string().optional(),
  currency: core.serialization.lazy(() => receptionUpdateAgentInfoRequestCurrency).optional(),
  operatingHours: core.serialization.property(
    'operating_hours',
    core.serialization.lazy(() => workingHours).optional(),
  ),
  toolCallSound: core.serialization.property(
    'tool_call_sound',
    core.serialization.lazy(() => toolCallSoundType).optional(),
  ),
});
export const receptionUpdateAgentInfoRequestResponse = receptionUpdateAgentInfoRequest;
export const receptionUpdateAgentInfoRequestRequest = receptionUpdateAgentInfoRequest;
