import * as core from '../../core';
import { ReceptionPhoneProvider, receptionPhoneProvider } from './ReceptionPhoneProvider';
import {
  ReceptionPhoneAssignmentDeactivationReason,
  receptionPhoneAssignmentDeactivationReason,
} from './ReceptionPhoneAssignmentDeactivationReason';
import {
  ReceptionPhoneRegulatoryStatus,
  receptionPhoneRegulatoryStatus,
} from './ReceptionPhoneRegulatoryStatus';
import { ApplicationNumberType, applicationNumberType } from './ApplicationNumberType';
import { PhoneNumber } from './PhoneNumber';
import { CountryCode } from './CountryCode';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A phone number held by the workspace.
 */
export interface ReceptionPhoneAssignment {
  /** Phone number in E.164 format. */
  phoneNumber?: PhoneNumber;
  /** True when the phone is bring-your-own: registered by the workspace using their own telephony provider (Twilio credentials or SIP trunk). BYO phones are never part of the shared pool, do not count against the plan's phone number limit, and are deleted (rather than returned to the pool) on release. */
  isByo?: boolean;
  /** How calls to the number reach ElevenLabs: through Twilio or a SIP trunk. */
  provider?: ReceptionPhoneProvider;
  /** US/Canada NANP area code (NPA) as an integer. */
  nanpAreaCode?: number;
  /** The receptionist that answers this number. Null when the workspace holds the number but no receptionist answers it yet. */
  customerFacingAgentId?: string;
  /** Unix timestamp when this number was deactivated; it is released 14 days later. Null when active. */
  deactivatedAtUnix?: number;
  /** Why this number was deactivated. Null when active. */
  deactivationReason?: ReceptionPhoneAssignmentDeactivationReason;
  /** Null for numbers that need no paperwork. `held` while the workspace's own application is under review, `approved` once it passed and the number is fully usable. */
  regulatoryStatus?: ReceptionPhoneRegulatoryStatus;
  /** The regulated number type this number was issued as. Null for numbers that need no paperwork. */
  regulatoryNumberType?: ApplicationNumberType;
  /** ISO country the regulated number was issued in. Null for numbers that need no paperwork. */
  regulatoryCountry?: CountryCode;
  /** The phone number assignment's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
  /** Whether the number is active; false during the 14 days before a deactivated number is released. */
  isActive?: boolean;
  /** Whether inbound calls from the public may reach the receptionist. */
  acceptsPublicCalls?: boolean;
}
/**
 * zurg schema for the ReceptionPhoneAssignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionPhoneAssignment: core.serialization.Schema<any, ReceptionPhoneAssignment> =
  core.serialization.object({
    phoneNumber: core.serialization.property(
      'phone_number',
      core.serialization.string().optional(),
    ),
    isByo: core.serialization.property('is_byo', core.serialization.boolean().optional()),
    provider: core.serialization.lazy(() => receptionPhoneProvider).optional(),
    nanpAreaCode: core.serialization.property(
      'nanp_area_code',
      core.serialization.number().optional(),
    ),
    customerFacingAgentId: core.serialization.property(
      'customer_facing_agent_id',
      core.serialization.string().optional(),
    ),
    deactivatedAtUnix: core.serialization.property(
      'deactivated_at_unix',
      core.serialization.number().optional(),
    ),
    deactivationReason: core.serialization.property(
      'deactivation_reason',
      core.serialization.lazy(() => receptionPhoneAssignmentDeactivationReason).optional(),
    ),
    regulatoryStatus: core.serialization.property(
      'regulatory_status',
      core.serialization.lazy(() => receptionPhoneRegulatoryStatus).optional(),
    ),
    regulatoryNumberType: core.serialization.property(
      'regulatory_number_type',
      core.serialization.lazy(() => applicationNumberType).optional(),
    ),
    regulatoryCountry: core.serialization.property(
      'regulatory_country',
      core.serialization.string().optional(),
    ),
    id: core.serialization.string(),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
    acceptsPublicCalls: core.serialization.property(
      'accepts_public_calls',
      core.serialization.boolean().optional(),
    ),
  });
export const receptionPhoneAssignmentResponse = receptionPhoneAssignment;
export const receptionPhoneAssignmentRequest = receptionPhoneAssignment;
