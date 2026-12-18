import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdConferenceTransferConfigInputCustomSipHeadersItem } from '../../api/types/SipColdConferenceTransferConfigInputCustomSipHeadersItem';
import type { SipColdConferenceTransferConfigInputCustomSipHeadersItem } from './SipColdConferenceTransferConfigInputCustomSipHeadersItem';

export const SipColdConferenceTransferConfigInputCustomSipHeaders: core.serialization.Schema<
  SipColdConferenceTransferConfigInputCustomSipHeaders.Raw,
  ElevenLabs.SipColdConferenceTransferConfigInputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => sipColdConferenceTransferConfigInputCustomSipHeadersItem),
);

export declare namespace SipColdConferenceTransferConfigInputCustomSipHeaders {
  export type Raw = SipColdConferenceTransferConfigInputCustomSipHeadersItem.Raw[];
}
