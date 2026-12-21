import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { ApiKeysClient } from '../resources/apiKeys/client/Client';

export declare namespace WorkspacesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Workspaces operations.
 * Provides methods to interact with Workspaces-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WorkspacesClient extends BaseService {
  protected _apiKeys: ApiKeysClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get apiKeys(): ApiKeysClient {
    return (this._apiKeys ??= new ApiKeysClient(this._options));
  }
}
