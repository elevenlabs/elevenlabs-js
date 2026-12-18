import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberTransferRequest,
  phoneNumberTransferResponse,
} from '../../api/types/PhoneNumberTransfer';
import type { PhoneNumberTransferCustomSipHeadersItem } from './PhoneNumberTransferCustomSipHeadersItem';
import type { PhoneNumberTransferPostDialDigits } from './PhoneNumberTransferPostDialDigits';
import type { PhoneNumberTransferTransferDestination } from './PhoneNumberTransferTransferDestination';
import type { TransferTypeEnum } from './TransferTypeEnum';
import type { UuiTransferConfig } from './UuiTransferConfig';

export const PhoneNumberTransfer: core.serialization.Schema<
  PhoneNumberTransfer.Raw,
  ElevenLabs.PhoneNumberTransfer
> = phoneNumberTransferResponse;

export declare namespace PhoneNumberTransfer {
  export interface Raw {
    custom_sip_headers?: PhoneNumberTransferCustomSipHeadersItem.Raw[] | null;
    transfer_destination: PhoneNumberTransferTransferDestination.Raw;
    transfer_type?: TransferTypeEnum.Raw | null;
    sip_refer_play_dialtone?: boolean | null;
    uui?: UuiTransferConfig.Raw | null;
    post_dial_digits?: PhoneNumberTransferPostDialDigits.Raw | null;
    phone_number?: string | null;
    condition: string;
  }
}
