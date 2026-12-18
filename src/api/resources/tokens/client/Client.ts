import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { SingleUseClient } from '../resources/singleUse/client/Client';

export declare namespace TokensClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Tokens operations.
 * Provides methods to interact with Tokens-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TokensClient extends BaseService {
  protected _singleUse: SingleUseClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get singleUse(): SingleUseClient {
    return (this._singleUse ??= new SingleUseClient(this._options));
  }
}
