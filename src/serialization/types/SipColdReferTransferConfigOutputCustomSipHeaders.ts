import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdReferTransferConfigOutputCustomSipHeadersItem } from '../../api/types/SipColdReferTransferConfigOutputCustomSipHeadersItem';
import type { SipColdReferTransferConfigOutputCustomSipHeadersItem } from './SipColdReferTransferConfigOutputCustomSipHeadersItem';

export const SipColdReferTransferConfigOutputCustomSipHeaders: core.serialization.Schema<
  SipColdReferTransferConfigOutputCustomSipHeaders.Raw,
  ElevenLabs.SipColdReferTransferConfigOutputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => sipColdReferTransferConfigOutputCustomSipHeadersItem),
);

export declare namespace SipColdReferTransferConfigOutputCustomSipHeaders {
  export type Raw = SipColdReferTransferConfigOutputCustomSipHeadersItem.Raw[];
}
