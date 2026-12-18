import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopyGreetingItem =
  | ResellerWelcomeCopyGreetingItem.Text
  | ResellerWelcomeCopyGreetingItem.Placeholder;

export namespace ResellerWelcomeCopyGreetingItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyGreetingItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyGreetingItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyGreetingItemResponse = resellerWelcomeCopyGreetingItem;
export const resellerWelcomeCopyGreetingItemRequest = resellerWelcomeCopyGreetingItem;
