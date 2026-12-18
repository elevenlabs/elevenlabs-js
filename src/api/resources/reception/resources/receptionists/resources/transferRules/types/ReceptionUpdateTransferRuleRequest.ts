import * as core from '../../../../../../../../core';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { PhoneNumber } from '../../../../../../../types/PhoneNumber';
import { ReceptionUpdateTransferRuleRequest } from '../client/requests/ReceptionUpdateTransferRuleRequest';

/**
 * Request model for updating an existing transfer rule.
 */
export type { ReceptionUpdateTransferRuleRequest };
/**
 * zurg schema for the ReceptionUpdateTransferRuleRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateTransferRuleRequest = core.serialization.object({
  label: core.serialization.string(),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  condition: core.serialization.string(),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.string().optional(),
  ),
});
export const receptionUpdateTransferRuleRequestResponse = receptionUpdateTransferRuleRequest;
export const receptionUpdateTransferRuleRequestRequest = receptionUpdateTransferRuleRequest;
