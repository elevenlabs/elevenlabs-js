import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSecretDependenciesResponseModelDependenciesRequest,
  getSecretDependenciesResponseModelDependenciesResponse,
} from '../../api/types/GetSecretDependenciesResponseModelDependencies';
import type { DependentPhoneNumberIdentifier } from './DependentPhoneNumberIdentifier';
import type { GetSecretDependenciesResponseModelDependenciesOneItem } from './GetSecretDependenciesResponseModelDependenciesOneItem';
import type { GetSecretDependenciesResponseModelDependenciesZeroItem } from './GetSecretDependenciesResponseModelDependenciesZeroItem';

export const GetSecretDependenciesResponseModelDependencies: core.serialization.Schema<
  GetSecretDependenciesResponseModelDependencies.Raw,
  ElevenLabs.GetSecretDependenciesResponseModelDependencies
> = getSecretDependenciesResponseModelDependenciesResponse;

export declare namespace GetSecretDependenciesResponseModelDependencies {
  export type Raw =
    | GetSecretDependenciesResponseModelDependenciesZeroItem.Raw[]
    | GetSecretDependenciesResponseModelDependenciesOneItem.Raw[]
    | DependentPhoneNumberIdentifier.Raw[];
}
