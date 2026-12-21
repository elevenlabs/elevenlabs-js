import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberTransferCustomSipHeadersItemRequest,
  phoneNumberTransferCustomSipHeadersItemResponse,
} from '../../api/types/PhoneNumberTransferCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const PhoneNumberTransferCustomSipHeadersItem: core.serialization.Schema<
  PhoneNumberTransferCustomSipHeadersItem.Raw,
  ElevenLabs.PhoneNumberTransferCustomSipHeadersItem
> = phoneNumberTransferCustomSipHeadersItemResponse;

export declare namespace PhoneNumberTransferCustomSipHeadersItem {
  export type Raw =
    | PhoneNumberTransferCustomSipHeadersItem.Static
    | PhoneNumberTransferCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
