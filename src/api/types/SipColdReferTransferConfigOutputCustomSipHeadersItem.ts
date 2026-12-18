import * as core from '../../core';
import { CustomSipHeader as _CustomSipHeader, customSipHeader } from './CustomSipHeader';
import {
  CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable,
  customSipHeaderWithDynamicVariable,
} from './CustomSipHeaderWithDynamicVariable';

export type SipColdReferTransferConfigOutputCustomSipHeadersItem =
  | SipColdReferTransferConfigOutputCustomSipHeadersItem.Static
  | SipColdReferTransferConfigOutputCustomSipHeadersItem.Dynamic;

export namespace SipColdReferTransferConfigOutputCustomSipHeadersItem {
  export interface Static extends _CustomSipHeader {
    type: 'static';
  }
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable {
    type: 'dynamic';
  }
}

export const sipColdReferTransferConfigOutputCustomSipHeadersItem: core.serialization.Schema<
  any,
  SipColdReferTransferConfigOutputCustomSipHeadersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => customSipHeader as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () =>
      customSipHeaderWithDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sipColdReferTransferConfigOutputCustomSipHeadersItemResponse =
  sipColdReferTransferConfigOutputCustomSipHeadersItem;
export const sipColdReferTransferConfigOutputCustomSipHeadersItemRequest =
  sipColdReferTransferConfigOutputCustomSipHeadersItem;
