import * as core from '../../../../../../core';
import { BaseService } from '../../../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../../../http/types';
import { ElevenLabsError } from '../../../../../../http/errors/throwable-error';
import { Supplier } from '../../../../../../http/utils/supplier';
import { AudioClient } from '../resources/audio/client/Client';

export declare namespace SamplesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Samples operations.
 * Provides methods to interact with Samples-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SamplesClient extends BaseService {
  protected _audio: AudioClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get audio(): AudioClient {
    return (this._audio ??= new AudioClient(this._options));
  }
}
