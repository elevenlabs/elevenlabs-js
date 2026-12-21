import * as core from '../../core';
import {
  GetSecretDependenciesResponseModelDependenciesZeroItem,
  getSecretDependenciesResponseModelDependenciesZeroItem,
} from './GetSecretDependenciesResponseModelDependenciesZeroItem';
import {
  GetSecretDependenciesResponseModelDependenciesOneItem,
  getSecretDependenciesResponseModelDependenciesOneItem,
} from './GetSecretDependenciesResponseModelDependenciesOneItem';
import {
  DependentPhoneNumberIdentifier,
  dependentPhoneNumberIdentifier,
} from './DependentPhoneNumberIdentifier';

export type GetSecretDependenciesResponseModelDependencies =
  | GetSecretDependenciesResponseModelDependenciesZeroItem[]
  | GetSecretDependenciesResponseModelDependenciesOneItem[]
  | DependentPhoneNumberIdentifier[];

export const getSecretDependenciesResponseModelDependencies: core.serialization.Schema<
  any,
  GetSecretDependenciesResponseModelDependencies
> = core.serialization.undiscriminatedUnion([
  core.serialization.list(
    core.serialization.lazy(() => getSecretDependenciesResponseModelDependenciesZeroItem),
  ),
  core.serialization.list(
    core.serialization.lazy(() => getSecretDependenciesResponseModelDependenciesOneItem),
  ),
  core.serialization.list(core.serialization.lazy(() => dependentPhoneNumberIdentifier)),
]);
export const getSecretDependenciesResponseModelDependenciesResponse =
  getSecretDependenciesResponseModelDependencies;
export const getSecretDependenciesResponseModelDependenciesRequest =
  getSecretDependenciesResponseModelDependencies;
