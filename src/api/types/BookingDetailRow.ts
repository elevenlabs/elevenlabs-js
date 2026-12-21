import * as core from '../../core';
import { BookingDetailRowLabelItem, bookingDetailRowLabelItem } from './BookingDetailRowLabelItem';
import { BookingDetailRowValueItem, bookingDetailRowValueItem } from './BookingDetailRowValueItem';

/**
 * A row in the booking details table (label + value, both block lists).
 */
export interface BookingDetailRow {
  label?: BookingDetailRowLabelItem[];
  value?: BookingDetailRowValueItem[];
}
/**
 * zurg schema for the BookingDetailRow model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bookingDetailRow: core.serialization.Schema<any, BookingDetailRow> =
  core.serialization.object({
    label: core.serialization
      .list(core.serialization.lazy(() => bookingDetailRowLabelItem))
      .optional(),
    value: core.serialization
      .list(core.serialization.lazy(() => bookingDetailRowValueItem))
      .optional(),
  });
export const bookingDetailRowResponse = bookingDetailRow;
export const bookingDetailRowRequest = bookingDetailRow;
