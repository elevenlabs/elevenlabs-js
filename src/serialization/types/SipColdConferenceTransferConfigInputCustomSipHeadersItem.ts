import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigInputCustomSipHeadersItemRequest,
  sipColdConferenceTransferConfigInputCustomSipHeadersItemResponse,
} from '../../api/types/SipColdConferenceTransferConfigInputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const SipColdConferenceTransferConfigInputCustomSipHeadersItem: core.serialization.Schema<
  SipColdConferenceTransferConfigInputCustomSipHeadersItem.Raw,
  ElevenLabs.SipColdConferenceTransferConfigInputCustomSipHeadersItem
> = sipColdConferenceTransferConfigInputCustomSipHeadersItemResponse;

export declare namespace SipColdConferenceTransferConfigInputCustomSipHeadersItem {
  export type Raw =
    | SipColdConferenceTransferConfigInputCustomSipHeadersItem.Static
    | SipColdConferenceTransferConfigInputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
