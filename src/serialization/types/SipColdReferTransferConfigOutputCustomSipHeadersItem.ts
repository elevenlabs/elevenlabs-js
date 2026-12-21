import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigOutputCustomSipHeadersItemRequest,
  sipColdReferTransferConfigOutputCustomSipHeadersItemResponse,
} from '../../api/types/SipColdReferTransferConfigOutputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const SipColdReferTransferConfigOutputCustomSipHeadersItem: core.serialization.Schema<
  SipColdReferTransferConfigOutputCustomSipHeadersItem.Raw,
  ElevenLabs.SipColdReferTransferConfigOutputCustomSipHeadersItem
> = sipColdReferTransferConfigOutputCustomSipHeadersItemResponse;

export declare namespace SipColdReferTransferConfigOutputCustomSipHeadersItem {
  export type Raw =
    | SipColdReferTransferConfigOutputCustomSipHeadersItem.Static
    | SipColdReferTransferConfigOutputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
