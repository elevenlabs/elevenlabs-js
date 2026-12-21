import * as core from '../../../../../../core';
import { BaseService } from '../../../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../../../http/types';
import { ElevenLabsError } from '../../../../../../http/errors/throwable-error';
import { Supplier } from '../../../../../../http/utils/supplier';
import { MembersClient } from '../resources/members/client/Client';
import { InvitesClient } from '../resources/invites/client/Client';

export declare namespace TeamClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Team operations.
 * Provides methods to interact with Team-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TeamClient extends BaseService {
  protected _members: MembersClient | undefined;
  protected _invites: InvitesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get members(): MembersClient {
    return (this._members ??= new MembersClient(this._options));
  }

  public get invites(): InvitesClient {
    return (this._invites ??= new InvitesClient(this._options));
  }
}
