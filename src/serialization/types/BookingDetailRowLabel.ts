import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bookingDetailRowLabelItem } from '../../api/types/BookingDetailRowLabelItem';
import type { BookingDetailRowLabelItem } from './BookingDetailRowLabelItem';

export const BookingDetailRowLabel: core.serialization.Schema<
  BookingDetailRowLabel.Raw,
  ElevenLabs.BookingDetailRowLabel
> = core.serialization.list(core.serialization.lazy(() => bookingDetailRowLabelItem));

export declare namespace BookingDetailRowLabel {
  export type Raw = BookingDetailRowLabelItem.Raw[];
}
