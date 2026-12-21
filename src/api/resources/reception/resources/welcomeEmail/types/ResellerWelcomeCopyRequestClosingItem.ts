import * as core from '../../../../../../core';
import { TextBlock as _TextBlock, textBlock } from '../../../../../types/TextBlock';
import {
  PlaceholderBlock as _PlaceholderBlock,
  placeholderBlock,
} from '../../../../../types/PlaceholderBlock';

export type ResellerWelcomeCopyRequestClosingItem =
  | ResellerWelcomeCopyRequestClosingItem.Text
  | ResellerWelcomeCopyRequestClosingItem.Placeholder;

export namespace ResellerWelcomeCopyRequestClosingItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyRequestClosingItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyRequestClosingItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyRequestClosingItemResponse = resellerWelcomeCopyRequestClosingItem;
export const resellerWelcomeCopyRequestClosingItemRequest = resellerWelcomeCopyRequestClosingItem;
