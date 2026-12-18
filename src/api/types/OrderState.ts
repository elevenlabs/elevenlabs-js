import * as core from '../../core';

export const OrderState = {
  Open: 'open',
  Submitted: 'submitted',
  Paid: 'paid',
  Accepted: 'accepted',
  Rejected: 'rejected',
  Done: 'done',
  Cancelling: 'cancelling',
  Cancelled: 'cancelled',
  Expired: 'expired',
  Merged: 'merged',
} as const;

export type OrderState = (typeof OrderState)[keyof typeof OrderState];

export const orderState: core.serialization.Schema<any, OrderState> = core.serialization.enum_([
  'open',
  'submitted',
  'paid',
  'accepted',
  'rejected',
  'done',
  'cancelling',
  'cancelled',
  'expired',
  'merged',
]);
