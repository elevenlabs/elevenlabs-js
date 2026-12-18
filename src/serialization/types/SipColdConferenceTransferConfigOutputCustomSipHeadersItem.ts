import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigOutputCustomSipHeadersItemRequest,
  sipColdConferenceTransferConfigOutputCustomSipHeadersItemResponse,
} from '../../api/types/SipColdConferenceTransferConfigOutputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const SipColdConferenceTransferConfigOutputCustomSipHeadersItem: core.serialization.Schema<
  SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutputCustomSipHeadersItem
> = sipColdConferenceTransferConfigOutputCustomSipHeadersItemResponse;

export declare namespace SipColdConferenceTransferConfigOutputCustomSipHeadersItem {
  export type Raw =
    | SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Static
    | SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
