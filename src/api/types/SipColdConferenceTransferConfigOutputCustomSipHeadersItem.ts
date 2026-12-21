import * as core from '../../core';
import { CustomSipHeader as _CustomSipHeader, customSipHeader } from './CustomSipHeader';
import {
  CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable,
  customSipHeaderWithDynamicVariable,
} from './CustomSipHeaderWithDynamicVariable';

export type SipColdConferenceTransferConfigOutputCustomSipHeadersItem =
  | SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Static
  | SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Dynamic;

export namespace SipColdConferenceTransferConfigOutputCustomSipHeadersItem {
  export interface Static extends _CustomSipHeader {
    type: 'static';
  }
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable {
    type: 'dynamic';
  }
}

export const sipColdConferenceTransferConfigOutputCustomSipHeadersItem: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigOutputCustomSipHeadersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => customSipHeader as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () =>
      customSipHeaderWithDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sipColdConferenceTransferConfigOutputCustomSipHeadersItemResponse =
  sipColdConferenceTransferConfigOutputCustomSipHeadersItem;
export const sipColdConferenceTransferConfigOutputCustomSipHeadersItemRequest =
  sipColdConferenceTransferConfigOutputCustomSipHeadersItem;
