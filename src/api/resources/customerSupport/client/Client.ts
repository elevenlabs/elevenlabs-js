import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { TagsClient } from '../resources/tags/client/Client';
import { RequestersClient } from '../resources/requesters/client/Client';
import { SlaPoliciesClient } from '../resources/slaPolicies/client/Client';
import { TicketsClient } from '../resources/tickets/client/Client';

export declare namespace CustomerSupportClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for CustomerSupport operations.
 * Provides methods to interact with CustomerSupport-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CustomerSupportClient extends BaseService {
  protected _tags: TagsClient | undefined;
  protected _requesters: RequestersClient | undefined;
  protected _slaPolicies: SlaPoliciesClient | undefined;
  protected _tickets: TicketsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get tags(): TagsClient {
    return (this._tags ??= new TagsClient(this._options));
  }

  public get requesters(): RequestersClient {
    return (this._requesters ??= new RequestersClient(this._options));
  }

  public get slaPolicies(): SlaPoliciesClient {
    return (this._slaPolicies ??= new SlaPoliciesClient(this._options));
  }

  public get tickets(): TicketsClient {
    return (this._tickets ??= new TicketsClient(this._options));
  }
}
