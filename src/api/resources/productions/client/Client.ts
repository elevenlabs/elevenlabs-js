import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { OrdersClient } from '../resources/orders/client/Client';

export declare namespace ProductionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Productions operations.
 * Provides methods to interact with Productions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ProductionsClient extends BaseService {
  protected _orders: OrdersClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get orders(): OrdersClient {
    return (this._orders ??= new OrdersClient(this._options));
  }
}
