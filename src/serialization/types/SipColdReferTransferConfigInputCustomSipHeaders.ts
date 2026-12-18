import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdReferTransferConfigInputCustomSipHeadersItem } from '../../api/types/SipColdReferTransferConfigInputCustomSipHeadersItem';
import type { SipColdReferTransferConfigInputCustomSipHeadersItem } from './SipColdReferTransferConfigInputCustomSipHeadersItem';

export const SipColdReferTransferConfigInputCustomSipHeaders: core.serialization.Schema<
  SipColdReferTransferConfigInputCustomSipHeaders.Raw,
  ElevenLabs.SipColdReferTransferConfigInputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => sipColdReferTransferConfigInputCustomSipHeadersItem),
);

export declare namespace SipColdReferTransferConfigInputCustomSipHeaders {
  export type Raw = SipColdReferTransferConfigInputCustomSipHeadersItem.Raw[];
}
