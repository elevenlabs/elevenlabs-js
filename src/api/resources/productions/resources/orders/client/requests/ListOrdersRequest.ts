import { OrderState, orderState } from '../../../../../../types/OrderState';

export interface ListOrdersRequest {
  /** Maximum number of orders to return per page. */
  pageSize?: number;
  /** Number of orders to skip for pagination. */
  offset?: number;
  /** Filter orders by one or more statuses. */
  status?: OrderState | OrderState[];
  /** Filter orders created on or after this date. */
  startDate?: Date;
  /** Filter orders created on or before this date. */
  endDate?: Date;
}
