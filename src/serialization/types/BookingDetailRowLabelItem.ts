import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bookingDetailRowLabelItemRequest,
  bookingDetailRowLabelItemResponse,
} from '../../api/types/BookingDetailRowLabelItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const BookingDetailRowLabelItem: core.serialization.Schema<
  BookingDetailRowLabelItem.Raw,
  ElevenLabs.BookingDetailRowLabelItem
> = bookingDetailRowLabelItemResponse;

export declare namespace BookingDetailRowLabelItem {
  export type Raw = BookingDetailRowLabelItem.Text | BookingDetailRowLabelItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
