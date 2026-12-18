import * as core from '../../../../../../core';
import { TextBlock as _TextBlock, textBlock } from '../../../../../types/TextBlock';
import {
  PlaceholderBlock as _PlaceholderBlock,
  placeholderBlock,
} from '../../../../../types/PlaceholderBlock';

export type ResellerWelcomeCopyRequestIntroItem =
  | ResellerWelcomeCopyRequestIntroItem.Text
  | ResellerWelcomeCopyRequestIntroItem.Placeholder;

export namespace ResellerWelcomeCopyRequestIntroItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyRequestIntroItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyRequestIntroItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyRequestIntroItemResponse = resellerWelcomeCopyRequestIntroItem;
export const resellerWelcomeCopyRequestIntroItemRequest = resellerWelcomeCopyRequestIntroItem;
