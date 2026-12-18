import * as core from '../../core';
import { PhoneNumberTransfer, phoneNumberTransfer } from './PhoneNumberTransfer';
import { TransferRuleInput, transferRuleInput } from './TransferRuleInput';

export interface TransferToNumberToolConfigInput {
  transfers: PhoneNumberTransfer[];
  /** Per-provider transfer configuration. Mutually exclusive with `transfers`: a tool sets exactly one of the two. When present, the configuration matching the call's telephony provider is offered to the agent and executed. */
  transferRules?: TransferRuleInput[];
  /** Whether to play a message to the client while they wait for transfer. Defaults to true for backward compatibility. */
  enableClientMessage?: boolean;
}
/**
 * zurg schema for the TransferToNumberToolConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberToolConfigInput: core.serialization.Schema<
  any,
  TransferToNumberToolConfigInput
> = core.serialization.object({
  transfers: core.serialization.list(core.serialization.lazy(() => phoneNumberTransfer)),
  transferRules: core.serialization.property(
    'transfer_rules',
    core.serialization.list(core.serialization.lazy(() => transferRuleInput)).optional(),
  ),
  enableClientMessage: core.serialization.property(
    'enable_client_message',
    core.serialization.boolean().optional(),
  ),
});
export const transferToNumberToolConfigInputResponse = transferToNumberToolConfigInput;
export const transferToNumberToolConfigInputRequest = transferToNumberToolConfigInput;
