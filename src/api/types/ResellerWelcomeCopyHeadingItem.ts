import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopyHeadingItem =
  | ResellerWelcomeCopyHeadingItem.Text
  | ResellerWelcomeCopyHeadingItem.Placeholder;

export namespace ResellerWelcomeCopyHeadingItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyHeadingItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyHeadingItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyHeadingItemResponse = resellerWelcomeCopyHeadingItem;
export const resellerWelcomeCopyHeadingItemRequest = resellerWelcomeCopyHeadingItem;
