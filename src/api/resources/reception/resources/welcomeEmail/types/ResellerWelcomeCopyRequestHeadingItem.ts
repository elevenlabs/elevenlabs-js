import * as core from '../../../../../../core';
import { TextBlock as _TextBlock, textBlock } from '../../../../../types/TextBlock';
import {
  PlaceholderBlock as _PlaceholderBlock,
  placeholderBlock,
} from '../../../../../types/PlaceholderBlock';

export type ResellerWelcomeCopyRequestHeadingItem =
  | ResellerWelcomeCopyRequestHeadingItem.Text
  | ResellerWelcomeCopyRequestHeadingItem.Placeholder;

export namespace ResellerWelcomeCopyRequestHeadingItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyRequestHeadingItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyRequestHeadingItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyRequestHeadingItemResponse = resellerWelcomeCopyRequestHeadingItem;
export const resellerWelcomeCopyRequestHeadingItemRequest = resellerWelcomeCopyRequestHeadingItem;
