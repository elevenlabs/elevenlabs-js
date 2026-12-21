import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopyCtaLabelItem =
  | ResellerWelcomeCopyCtaLabelItem.Text
  | ResellerWelcomeCopyCtaLabelItem.Placeholder;

export namespace ResellerWelcomeCopyCtaLabelItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyCtaLabelItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyCtaLabelItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyCtaLabelItemResponse = resellerWelcomeCopyCtaLabelItem;
export const resellerWelcomeCopyCtaLabelItemRequest = resellerWelcomeCopyCtaLabelItem;
