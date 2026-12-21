import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { ReceptionistsClient } from '../resources/receptionists/client/Client';
import { TeamClient } from '../resources/team/client/Client';
import { ConversationsClient } from '../resources/conversations/client/Client';
import { PhoneNumbersClient } from '../resources/phoneNumbers/client/Client';
import { AssetsClient } from '../resources/assets/client/Client';
import { WorkspacesClient } from '../resources/workspaces/client/Client';
import { ServicesClient } from '../resources/services/client/Client';
import { ProductsClient } from '../resources/products/client/Client';
import { StaffClient } from '../resources/staff/client/Client';
import { PronunciationRulesClient } from '../resources/pronunciationRules/client/Client';
import { HolidaysClient } from '../resources/holidays/client/Client';
import { LocationsClient } from '../resources/locations/client/Client';
import { BusinessProfileClient } from '../resources/businessProfile/client/Client';
import { KnowledgeSourcesClient } from '../resources/knowledgeSources/client/Client';
import { SubscriptionsClient } from '../resources/subscriptions/client/Client';
import { TiersClient } from '../resources/tiers/client/Client';
import { EmailBrandingClient } from '../resources/emailBranding/client/Client';
import { WelcomeEmailClient } from '../resources/welcomeEmail/client/Client';
import { BillingClient } from '../resources/billing/client/Client';
import { BulkOperationsClient } from '../resources/bulkOperations/client/Client';

export declare namespace ReceptionClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Reception operations.
 * Provides methods to interact with Reception-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ReceptionClient extends BaseService {
  protected _receptionists: ReceptionistsClient | undefined;
  protected _team: TeamClient | undefined;
  protected _conversations: ConversationsClient | undefined;
  protected _phoneNumbers: PhoneNumbersClient | undefined;
  protected _assets: AssetsClient | undefined;
  protected _workspaces: WorkspacesClient | undefined;
  protected _services: ServicesClient | undefined;
  protected _products: ProductsClient | undefined;
  protected _staff: StaffClient | undefined;
  protected _pronunciationRules: PronunciationRulesClient | undefined;
  protected _holidays: HolidaysClient | undefined;
  protected _locations: LocationsClient | undefined;
  protected _businessProfile: BusinessProfileClient | undefined;
  protected _knowledgeSources: KnowledgeSourcesClient | undefined;
  protected _subscriptions: SubscriptionsClient | undefined;
  protected _tiers: TiersClient | undefined;
  protected _emailBranding: EmailBrandingClient | undefined;
  protected _welcomeEmail: WelcomeEmailClient | undefined;
  protected _billing: BillingClient | undefined;
  protected _bulkOperations: BulkOperationsClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get receptionists(): ReceptionistsClient {
    return (this._receptionists ??= new ReceptionistsClient(this._options));
  }

  public get team(): TeamClient {
    return (this._team ??= new TeamClient(this._options));
  }

  public get conversations(): ConversationsClient {
    return (this._conversations ??= new ConversationsClient(this._options));
  }

  public get phoneNumbers(): PhoneNumbersClient {
    return (this._phoneNumbers ??= new PhoneNumbersClient(this._options));
  }

  public get assets(): AssetsClient {
    return (this._assets ??= new AssetsClient(this._options));
  }

  public get workspaces(): WorkspacesClient {
    return (this._workspaces ??= new WorkspacesClient(this._options));
  }

  public get services(): ServicesClient {
    return (this._services ??= new ServicesClient(this._options));
  }

  public get products(): ProductsClient {
    return (this._products ??= new ProductsClient(this._options));
  }

  public get staff(): StaffClient {
    return (this._staff ??= new StaffClient(this._options));
  }

  public get pronunciationRules(): PronunciationRulesClient {
    return (this._pronunciationRules ??= new PronunciationRulesClient(this._options));
  }

  public get holidays(): HolidaysClient {
    return (this._holidays ??= new HolidaysClient(this._options));
  }

  public get locations(): LocationsClient {
    return (this._locations ??= new LocationsClient(this._options));
  }

  public get businessProfile(): BusinessProfileClient {
    return (this._businessProfile ??= new BusinessProfileClient(this._options));
  }

  public get knowledgeSources(): KnowledgeSourcesClient {
    return (this._knowledgeSources ??= new KnowledgeSourcesClient(this._options));
  }

  public get subscriptions(): SubscriptionsClient {
    return (this._subscriptions ??= new SubscriptionsClient(this._options));
  }

  public get tiers(): TiersClient {
    return (this._tiers ??= new TiersClient(this._options));
  }

  public get emailBranding(): EmailBrandingClient {
    return (this._emailBranding ??= new EmailBrandingClient(this._options));
  }

  public get welcomeEmail(): WelcomeEmailClient {
    return (this._welcomeEmail ??= new WelcomeEmailClient(this._options));
  }

  public get billing(): BillingClient {
    return (this._billing ??= new BillingClient(this._options));
  }

  public get bulkOperations(): BulkOperationsClient {
    return (this._bulkOperations ??= new BulkOperationsClient(this._options));
  }
}
