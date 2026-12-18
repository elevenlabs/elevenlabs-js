import * as core from '../../core';
import {
  ReceptionAgentInfoResponseCurrency,
  receptionAgentInfoResponseCurrency,
} from './ReceptionAgentInfoResponseCurrency';
import { WorkingHours, workingHours } from './WorkingHours';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { WorkspaceNow, workspaceNow } from './WorkspaceNow';
import { CountryCode } from './CountryCode';

/**
 * The business profile, with the current time in the business's timezone.
 */
export interface ReceptionAgentInfoResponse {
  /** Name of the business. */
  businessName?: string;
  /** ISO 3166-1 alpha-2 country code where the business is based (e.g. 'US', 'PL', 'DE'). */
  businessCountry?: CountryCode;
  /** What the business does, given to the receptionist. */
  businessDescription?: string;
  /** IANA timezone of the business. */
  timezone?: string;
  /** Currency code for all prices (ISO 4217) */
  currency?: ReceptionAgentInfoResponseCurrency;
  operatingHours?: WorkingHours;
  /** Ambient sound played while any receptionist runs a tool (e.g. checking availability or looking up a client), filling the silence callers would otherwise hear. One sound for the whole workspace, because custom webhook and MCP tools are shared by every receptionist. Off when null. */
  toolCallSound?: ToolCallSoundType;
  /** ID of the business profile. */
  id: string;
  /** When the business profile was created, as a Unix timestamp in seconds. */
  createdAtUnix: number;
  /** When the business profile was last updated, as a Unix timestamp in seconds. */
  updatedAtUnix: number;
  workspaceNow?: WorkspaceNow;
}
/**
 * zurg schema for the ReceptionAgentInfoResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionAgentInfoResponse: core.serialization.Schema<
  any,
  ReceptionAgentInfoResponse
> = core.serialization.object({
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
  currency: core.serialization.lazy(() => receptionAgentInfoResponseCurrency).optional(),
  operatingHours: core.serialization.property(
    'operating_hours',
    core.serialization.lazy(() => workingHours).optional(),
  ),
  toolCallSound: core.serialization.property(
    'tool_call_sound',
    core.serialization.lazy(() => toolCallSoundType).optional(),
  ),
  id: core.serialization.string(),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
  workspaceNow: core.serialization.property(
    'workspace_now',
    core.serialization.lazy(() => workspaceNow).optional(),
  ),
});
export const receptionAgentInfoResponseResponse = receptionAgentInfoResponse;
export const receptionAgentInfoResponseRequest = receptionAgentInfoResponse;
