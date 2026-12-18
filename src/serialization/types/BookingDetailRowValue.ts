import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bookingDetailRowValueItem } from '../../api/types/BookingDetailRowValueItem';
import type { BookingDetailRowValueItem } from './BookingDetailRowValueItem';

export const BookingDetailRowValue: core.serialization.Schema<
  BookingDetailRowValue.Raw,
  ElevenLabs.BookingDetailRowValue
> = core.serialization.list(core.serialization.lazy(() => bookingDetailRowValueItem));

export declare namespace BookingDetailRowValue {
  export type Raw = BookingDetailRowValueItem.Raw[];
}
