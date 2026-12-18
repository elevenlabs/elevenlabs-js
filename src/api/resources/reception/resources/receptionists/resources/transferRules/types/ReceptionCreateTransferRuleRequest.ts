import * as core from '../../../../../../../../core';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { PhoneNumber } from '../../../../../../../types/PhoneNumber';
import { ReceptionCreateTransferRuleRequest } from '../client/requests/ReceptionCreateTransferRuleRequest';

/**
 * Request model for creating a new transfer rule.
 */
export type { ReceptionCreateTransferRuleRequest };
/**
 * zurg schema for the ReceptionCreateTransferRuleRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCreateTransferRuleRequest = core.serialization.object({
  label: core.serialization.string(),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  condition: core.serialization.string(),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.string().optional(),
  ),
});
export const receptionCreateTransferRuleRequestResponse = receptionCreateTransferRuleRequest;
export const receptionCreateTransferRuleRequestRequest = receptionCreateTransferRuleRequest;
