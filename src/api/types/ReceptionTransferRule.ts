import * as core from '../../core';
import { StrippedStr } from './StrippedStr';
import { PhoneNumber } from './PhoneNumber';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A configured phone number that the agent can transfer calls to.
 */
export interface ReceptionTransferRule {
  label: StrippedStr;
  phoneNumber: PhoneNumber;
  condition: StrippedStr;
  /** DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only. */
  postDialDigits?: string;
  /** ID of the transfer rule. */
  id?: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** When the transfer rule was last edited, as a Unix timestamp in seconds; unset until its first edit. */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the ReceptionTransferRule model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionTransferRule: core.serialization.Schema<any, ReceptionTransferRule> =
  core.serialization.object({
    label: core.serialization.string(),
    phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
    condition: core.serialization.string(),
    postDialDigits: core.serialization.property(
      'post_dial_digits',
      core.serialization.string().optional(),
    ),
    id: core.serialization.string().optional(),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
  });
export const receptionTransferRuleResponse = receptionTransferRule;
export const receptionTransferRuleRequest = receptionTransferRule;
