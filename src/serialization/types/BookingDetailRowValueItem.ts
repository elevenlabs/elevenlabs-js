import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bookingDetailRowValueItemRequest,
  bookingDetailRowValueItemResponse,
} from '../../api/types/BookingDetailRowValueItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const BookingDetailRowValueItem: core.serialization.Schema<
  BookingDetailRowValueItem.Raw,
  ElevenLabs.BookingDetailRowValueItem
> = bookingDetailRowValueItemResponse;

export declare namespace BookingDetailRowValueItem {
  export type Raw = BookingDetailRowValueItem.Text | BookingDetailRowValueItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
