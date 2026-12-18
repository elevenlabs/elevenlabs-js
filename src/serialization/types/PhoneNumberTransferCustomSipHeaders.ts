import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneNumberTransferCustomSipHeadersItem } from '../../api/types/PhoneNumberTransferCustomSipHeadersItem';
import type { PhoneNumberTransferCustomSipHeadersItem } from './PhoneNumberTransferCustomSipHeadersItem';

export const PhoneNumberTransferCustomSipHeaders: core.serialization.Schema<
  PhoneNumberTransferCustomSipHeaders.Raw,
  ElevenLabs.PhoneNumberTransferCustomSipHeaders
> = core.serialization.list(core.serialization.lazy(() => phoneNumberTransferCustomSipHeadersItem));

export declare namespace PhoneNumberTransferCustomSipHeaders {
  export type Raw = PhoneNumberTransferCustomSipHeadersItem.Raw[];
}
