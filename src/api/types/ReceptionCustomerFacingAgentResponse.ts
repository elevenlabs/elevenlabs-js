import * as core from '../../core';
import {
  ReceptionCustomerFacingConfigOutput,
  receptionCustomerFacingConfigOutput,
} from './ReceptionCustomerFacingConfigOutput';
import {
  ReceptionCustomerFacingAgentDeactivationReason,
  receptionCustomerFacingAgentDeactivationReason,
} from './ReceptionCustomerFacingAgentDeactivationReason';
import { ReceptionWidgetAppearance, receptionWidgetAppearance } from './ReceptionWidgetAppearance';

/**
 * A receptionist.
 */
export interface ReceptionCustomerFacingAgentResponse {
  /** ID of the ElevenLabs agent behind this receptionist. */
  agentId?: string;
  config?: ReceptionCustomerFacingConfigOutput;
  /** Unix timestamp when this receptionist was deactivated. None when active. */
  deactivatedAtUnix?: number;
  /** Why this receptionist was deactivated. None when active. */
  deactivationReason?: ReceptionCustomerFacingAgentDeactivationReason;
  /** Display name of the receptionist. */
  name?: string;
  /** False when the receptionist's underlying agent was deleted; it cannot take calls until it is set up again. */
  agentExists?: boolean;
  /** Whether this receptionist can configure and use transfer rules. */
  isTransferAllowed?: boolean;
  /** How the website widget looks. Null when the agent is missing. Unset labels follow the receptionist's language. */
  widget?: ReceptionWidgetAppearance;
  /** Whether the receptionist is active. Inactive receptionists take no live calls. */
  isActive?: boolean;
}
/**
 * zurg schema for the ReceptionCustomerFacingAgentResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCustomerFacingAgentResponse: core.serialization.Schema<
  any,
  ReceptionCustomerFacingAgentResponse
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  config: core.serialization.lazy(() => receptionCustomerFacingConfigOutput).optional(),
  deactivatedAtUnix: core.serialization.property(
    'deactivated_at_unix',
    core.serialization.number().optional(),
  ),
  deactivationReason: core.serialization.property(
    'deactivation_reason',
    core.serialization.lazy(() => receptionCustomerFacingAgentDeactivationReason).optional(),
  ),
  name: core.serialization.string().optional(),
  agentExists: core.serialization.property('agent_exists', core.serialization.boolean().optional()),
  isTransferAllowed: core.serialization.property(
    'is_transfer_allowed',
    core.serialization.boolean().optional(),
  ),
  widget: core.serialization.lazy(() => receptionWidgetAppearance).optional(),
  isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
});
export const receptionCustomerFacingAgentResponseResponse = receptionCustomerFacingAgentResponse;
export const receptionCustomerFacingAgentResponseRequest = receptionCustomerFacingAgentResponse;
