import * as core from '../../core';
import {
  PhoneNumberTransferCustomSipHeadersItem,
  phoneNumberTransferCustomSipHeadersItem,
} from './PhoneNumberTransferCustomSipHeadersItem';
import {
  PhoneNumberTransferTransferDestination,
  phoneNumberTransferTransferDestination,
} from './PhoneNumberTransferTransferDestination';
import { TransferTypeEnum, transferTypeEnum } from './TransferTypeEnum';
import { UuiTransferConfig, uuiTransferConfig } from './UuiTransferConfig';
import {
  PhoneNumberTransferPostDialDigits,
  phoneNumberTransferPostDialDigits,
} from './PhoneNumberTransferPostDialDigits';

export interface PhoneNumberTransfer {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders?: PhoneNumberTransferCustomSipHeadersItem[];
  transferDestination: PhoneNumberTransferTransferDestination;
  transferType?: TransferTypeEnum;
  /** When True, a ringing tone is played on the original call leg while a SIP REFER transfer completes. The tone is carried over RTP to the SIP peer executing the REFER, so disable this if the receiving system (e.g. an SBC or contact center) should not hear it. When disabled the caller hears silence until the transfer completes. SIP REFER transfers only. */
  sipReferPlayDialtone?: boolean;
  /** User-to-User Information (RFC 7433) to attach to SIP REFER transfers. Carries call context such as CRM identifiers or escalation reason across the transfer boundary. */
  uui?: UuiTransferConfig;
  /** DTMF digits to send after call connects (e.g., 'ww1234' for extension). Can be either a static value or a dynamic variable reference. Use 'w' for 0.5s pause. Only supported for Twilio transfers. */
  postDialDigits?: PhoneNumberTransferPostDialDigits;
  phoneNumber?: string;
  condition: string;
}
/**
 * zurg schema for the PhoneNumberTransfer model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneNumberTransfer: core.serialization.Schema<any, PhoneNumberTransfer> =
  core.serialization.object({
    customSipHeaders: core.serialization.property(
      'custom_sip_headers',
      core.serialization
        .list(core.serialization.lazy(() => phoneNumberTransferCustomSipHeadersItem))
        .optional(),
    ),
    transferDestination: core.serialization.property(
      'transfer_destination',
      core.serialization.lazy(() => phoneNumberTransferTransferDestination),
    ),
    transferType: core.serialization.property(
      'transfer_type',
      core.serialization.lazy(() => transferTypeEnum).optional(),
    ),
    sipReferPlayDialtone: core.serialization.property(
      'sip_refer_play_dialtone',
      core.serialization.boolean().optional(),
    ),
    uui: core.serialization.lazy(() => uuiTransferConfig).optional(),
    postDialDigits: core.serialization.property(
      'post_dial_digits',
      core.serialization.lazy(() => phoneNumberTransferPostDialDigits).optional(),
    ),
    phoneNumber: core.serialization.property(
      'phone_number',
      core.serialization.string().optional(),
    ),
    condition: core.serialization.string(),
  });
export const phoneNumberTransferResponse = phoneNumberTransfer;
export const phoneNumberTransferRequest = phoneNumberTransfer;
