import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopyIntroItem =
  | ResellerWelcomeCopyIntroItem.Text
  | ResellerWelcomeCopyIntroItem.Placeholder;

export namespace ResellerWelcomeCopyIntroItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyIntroItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyIntroItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyIntroItemResponse = resellerWelcomeCopyIntroItem;
export const resellerWelcomeCopyIntroItemRequest = resellerWelcomeCopyIntroItem;
