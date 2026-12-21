import * as core from '../../../../../../core';
import { TextBlock as _TextBlock, textBlock } from '../../../../../types/TextBlock';
import {
  PlaceholderBlock as _PlaceholderBlock,
  placeholderBlock,
} from '../../../../../types/PlaceholderBlock';

export type ResellerWelcomeCopyRequestGreetingItem =
  | ResellerWelcomeCopyRequestGreetingItem.Text
  | ResellerWelcomeCopyRequestGreetingItem.Placeholder;

export namespace ResellerWelcomeCopyRequestGreetingItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyRequestGreetingItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyRequestGreetingItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyRequestGreetingItemResponse =
  resellerWelcomeCopyRequestGreetingItem;
export const resellerWelcomeCopyRequestGreetingItemRequest = resellerWelcomeCopyRequestGreetingItem;
