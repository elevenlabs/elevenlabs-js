import * as core from '../../core';
import { TerminalDisposition, terminalDisposition } from './TerminalDisposition';
import { FlattenedConfigOverrides, flattenedConfigOverrides } from './FlattenedConfigOverrides';
import { LeadDeliveryView, leadDeliveryView } from './LeadDeliveryView';

export interface LeadDetailResponse {
  leadId: string;
  /** The `id` given to this recipient when the campaign was created. */
  recipientId?: string;
  /** The number the lead's next call dials. It changes when the lead moves on to another listed number or the contact asks to be called on a different one. */
  phoneNumber: string;
  /** The lead's listed numbers, in calling order. */
  phoneNumbers?: string[];
  /** The position in `phone_numbers` of the number being called. */
  phoneNumbersIndex: number;
  /** The timezone the recipient's calling windows are read in; unset when the lead follows the campaign's. */
  timezoneOverride?: string;
  /** The contact's identity: the `user_id` submitted in `conversation_initiation_client_data`, else the lead's phone number. */
  userId: string;
  /** Calls placed, counted against the policy's `max_total_calls`. */
  attemptCount: number;
  /** Failed calls to the current number; resets on a new number. */
  failureCount: number;
  /** Callbacks the contact asked for. */
  callbackCount: number;
  /** Times the contact asked to be called on another number. */
  redirectCount: number;
  /** Set when the contact asked not to be called, the lead was removed, or the campaign stopped. The lead isn't called again. */
  doNotCall: boolean;
  /** Why the lead won't be called again; unset while it may be. */
  terminalDisposition?: TerminalDisposition;
  /** When the lead joined the campaign; unset on older leads. */
  createdAtUnix?: number;
  updatedAtUnix: number;
  /** The dynamic variables submitted for the lead, with secrets redacted. */
  dynamicVariables: Record<string, unknown>;
  overrides: FlattenedConfigOverrides;
  /** The lead's latest message delivery; set on message campaigns. */
  delivery?: LeadDeliveryView;
}
/**
 * zurg schema for the LeadDetailResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const leadDetailResponse: core.serialization.Schema<any, LeadDetailResponse> =
  core.serialization.object({
    leadId: core.serialization.property('lead_id', core.serialization.string()),
    recipientId: core.serialization.property(
      'recipient_id',
      core.serialization.string().optional(),
    ),
    phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
    phoneNumbers: core.serialization.property(
      'phone_numbers',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    phoneNumbersIndex: core.serialization.property(
      'phone_numbers_index',
      core.serialization.number(),
    ),
    timezoneOverride: core.serialization.property(
      'timezone_override',
      core.serialization.string().optional(),
    ),
    userId: core.serialization.property('user_id', core.serialization.string()),
    attemptCount: core.serialization.property('attempt_count', core.serialization.number()),
    failureCount: core.serialization.property('failure_count', core.serialization.number()),
    callbackCount: core.serialization.property('callback_count', core.serialization.number()),
    redirectCount: core.serialization.property('redirect_count', core.serialization.number()),
    doNotCall: core.serialization.property('do_not_call', core.serialization.boolean()),
    terminalDisposition: core.serialization.property(
      'terminal_disposition',
      core.serialization.lazy(() => terminalDisposition).optional(),
    ),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
    dynamicVariables: core.serialization.property(
      'dynamic_variables',
      core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    overrides: core.serialization.lazy(() => flattenedConfigOverrides),
    delivery: core.serialization.lazy(() => leadDeliveryView).optional(),
  });
export const leadDetailResponseResponse = leadDetailResponse;
export const leadDetailResponseRequest = leadDetailResponse;
