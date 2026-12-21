import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigInputCustomSipHeadersItemRequest,
  sipColdReferTransferConfigInputCustomSipHeadersItemResponse,
} from '../../api/types/SipColdReferTransferConfigInputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const SipColdReferTransferConfigInputCustomSipHeadersItem: core.serialization.Schema<
  SipColdReferTransferConfigInputCustomSipHeadersItem.Raw,
  ElevenLabs.SipColdReferTransferConfigInputCustomSipHeadersItem
> = sipColdReferTransferConfigInputCustomSipHeadersItemResponse;

export declare namespace SipColdReferTransferConfigInputCustomSipHeadersItem {
  export type Raw =
    | SipColdReferTransferConfigInputCustomSipHeadersItem.Static
    | SipColdReferTransferConfigInputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
