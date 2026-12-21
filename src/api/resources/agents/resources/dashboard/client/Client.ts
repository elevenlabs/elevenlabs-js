import * as core from '../../../../../../core';
import { BaseService } from '../../../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../../../http/types';
import { ElevenLabsError } from '../../../../../../http/errors/throwable-error';
import { Supplier } from '../../../../../../http/utils/supplier';
import { SettingsClient } from '../resources/settings/client/Client';

export declare namespace DashboardClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Dashboard operations.
 * Provides methods to interact with Dashboard-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class DashboardClient extends BaseService {
  protected _settings: SettingsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get settings(): SettingsClient {
    return (this._settings ??= new SettingsClient(this._options));
  }
}
