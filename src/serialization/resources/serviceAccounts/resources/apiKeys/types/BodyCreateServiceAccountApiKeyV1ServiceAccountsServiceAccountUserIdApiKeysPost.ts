import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest,
  createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost';
import type { BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions } from './BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions';

export const BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost: core.serialization.Schema<
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost
> = createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse;

export declare namespace BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost {
  export interface Raw {
    name: string;
    permissions: BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions.Raw;
    character_limit?: number | null;
    allowed_ips?: string[] | null;
    third_party_disable_allowed?: boolean | null;
    tts_concurrency_limit?: number | null;
    dubbing_concurrency_limit?: number | null;
    music_concurrency_limit?: number | null;
    expires_at_unix?: number | null;
  }
}
