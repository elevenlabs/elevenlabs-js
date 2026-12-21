import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopyBodyItem =
  | ResellerWelcomeCopyBodyItem.Text
  | ResellerWelcomeCopyBodyItem.Placeholder;

export namespace ResellerWelcomeCopyBodyItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopyBodyItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopyBodyItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopyBodyItemResponse = resellerWelcomeCopyBodyItem;
export const resellerWelcomeCopyBodyItemRequest = resellerWelcomeCopyBodyItem;
