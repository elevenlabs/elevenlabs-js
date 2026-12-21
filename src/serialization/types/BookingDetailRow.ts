import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bookingDetailRowRequest,
  bookingDetailRowResponse,
} from '../../api/types/BookingDetailRow';
import type { BookingDetailRowLabelItem } from './BookingDetailRowLabelItem';
import type { BookingDetailRowValueItem } from './BookingDetailRowValueItem';

export const BookingDetailRow: core.serialization.Schema<
  BookingDetailRow.Raw,
  ElevenLabs.BookingDetailRow
> = bookingDetailRowResponse;

export declare namespace BookingDetailRow {
  export interface Raw {
    label?: BookingDetailRowLabelItem.Raw[] | null;
    value?: BookingDetailRowValueItem.Raw[] | null;
  }
}
