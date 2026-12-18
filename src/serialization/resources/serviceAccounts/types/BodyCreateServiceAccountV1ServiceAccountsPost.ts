import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateServiceAccountV1ServiceAccountsPostRequest,
  bodyCreateServiceAccountV1ServiceAccountsPostResponse,
} from '../../../../api/resources/serviceAccounts/types/BodyCreateServiceAccountV1ServiceAccountsPost';
import type { DefaultSharingGroupConfig } from '../../../types/DefaultSharingGroupConfig';

export const BodyCreateServiceAccountV1ServiceAccountsPost: core.serialization.Schema<
  BodyCreateServiceAccountV1ServiceAccountsPost.Raw,
  ElevenLabs.serviceAccounts.BodyCreateServiceAccountV1ServiceAccountsPost
> = bodyCreateServiceAccountV1ServiceAccountsPostResponse;

export declare namespace BodyCreateServiceAccountV1ServiceAccountsPost {
  export interface Raw {
    name: string;
    default_sharing_groups?: DefaultSharingGroupConfig.Raw[] | null;
  }
}
