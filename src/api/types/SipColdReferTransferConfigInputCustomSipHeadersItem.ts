import * as core from '../../core';
import { CustomSipHeader as _CustomSipHeader, customSipHeader } from './CustomSipHeader';
import {
  CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable,
  customSipHeaderWithDynamicVariable,
} from './CustomSipHeaderWithDynamicVariable';

export type SipColdReferTransferConfigInputCustomSipHeadersItem =
  | SipColdReferTransferConfigInputCustomSipHeadersItem.Static
  | SipColdReferTransferConfigInputCustomSipHeadersItem.Dynamic;

export namespace SipColdReferTransferConfigInputCustomSipHeadersItem {
  export interface Static extends _CustomSipHeader {
    type: 'static';
  }
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable {
    type: 'dynamic';
  }
}

export const sipColdReferTransferConfigInputCustomSipHeadersItem: core.serialization.Schema<
  any,
  SipColdReferTransferConfigInputCustomSipHeadersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => customSipHeader as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () =>
      customSipHeaderWithDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sipColdReferTransferConfigInputCustomSipHeadersItemResponse =
  sipColdReferTransferConfigInputCustomSipHeadersItem;
export const sipColdReferTransferConfigInputCustomSipHeadersItemRequest =
  sipColdReferTransferConfigInputCustomSipHeadersItem;
