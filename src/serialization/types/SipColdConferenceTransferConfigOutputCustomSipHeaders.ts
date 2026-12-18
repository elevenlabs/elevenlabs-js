import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdConferenceTransferConfigOutputCustomSipHeadersItem } from '../../api/types/SipColdConferenceTransferConfigOutputCustomSipHeadersItem';
import type { SipColdConferenceTransferConfigOutputCustomSipHeadersItem } from './SipColdConferenceTransferConfigOutputCustomSipHeadersItem';

export const SipColdConferenceTransferConfigOutputCustomSipHeaders: core.serialization.Schema<
  SipColdConferenceTransferConfigOutputCustomSipHeaders.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => sipColdConferenceTransferConfigOutputCustomSipHeadersItem),
);

export declare namespace SipColdConferenceTransferConfigOutputCustomSipHeaders {
  export type Raw = SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Raw[];
}
