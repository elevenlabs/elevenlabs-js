import * as core from '../../core';
import { CustomSipHeader as _CustomSipHeader, customSipHeader } from './CustomSipHeader';
import {
  CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable,
  customSipHeaderWithDynamicVariable,
} from './CustomSipHeaderWithDynamicVariable';

export type SipColdConferenceTransferConfigInputCustomSipHeadersItem =
  | SipColdConferenceTransferConfigInputCustomSipHeadersItem.Static
  | SipColdConferenceTransferConfigInputCustomSipHeadersItem.Dynamic;

export namespace SipColdConferenceTransferConfigInputCustomSipHeadersItem {
  export interface Static extends _CustomSipHeader {
    type: 'static';
  }
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable {
    type: 'dynamic';
  }
}

export const sipColdConferenceTransferConfigInputCustomSipHeadersItem: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigInputCustomSipHeadersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => customSipHeader as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () =>
      customSipHeaderWithDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sipColdConferenceTransferConfigInputCustomSipHeadersItemResponse =
  sipColdConferenceTransferConfigInputCustomSipHeadersItem;
export const sipColdConferenceTransferConfigInputCustomSipHeadersItemRequest =
  sipColdConferenceTransferConfigInputCustomSipHeadersItem;
