import * as core from '../../core';
import { TextBlock as _TextBlock, textBlock } from './TextBlock';
import { PlaceholderBlock as _PlaceholderBlock, placeholderBlock } from './PlaceholderBlock';

export type ResellerWelcomeCopySubjectItem =
  | ResellerWelcomeCopySubjectItem.Text
  | ResellerWelcomeCopySubjectItem.Placeholder;

export namespace ResellerWelcomeCopySubjectItem {
  export interface Text extends _TextBlock {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock {
    type: 'placeholder';
  }
}

export const resellerWelcomeCopySubjectItem: core.serialization.Schema<
  any,
  ResellerWelcomeCopySubjectItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  placeholder: core.serialization.lazyObject(
    () => placeholderBlock as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const resellerWelcomeCopySubjectItemResponse = resellerWelcomeCopySubjectItem;
export const resellerWelcomeCopySubjectItemRequest = resellerWelcomeCopySubjectItem;
