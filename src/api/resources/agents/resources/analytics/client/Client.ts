import * as core from '../../../../../../core';
import { BaseService } from '../../../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../../../http/types';
import { ElevenLabsError } from '../../../../../../http/errors/throwable-error';
import { Supplier } from '../../../../../../http/utils/supplier';
import { LiveCountClient } from '../resources/liveCount/client/Client';

export declare namespace AnalyticsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Analytics operations.
 * Provides methods to interact with Analytics-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AnalyticsClient extends BaseService {
  protected _liveCount: LiveCountClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get liveCount(): LiveCountClient {
    return (this._liveCount ??= new LiveCountClient(this._options));
  }
}
