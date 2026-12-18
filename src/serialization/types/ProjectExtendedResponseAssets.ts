import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseAssetsItem } from '../../api/types/ProjectExtendedResponseAssetsItem';
import type { ProjectExtendedResponseAssetsItem } from './ProjectExtendedResponseAssetsItem';

export const ProjectExtendedResponseAssets: core.serialization.Schema<
  ProjectExtendedResponseAssets.Raw,
  ElevenLabs.ProjectExtendedResponseAssets
> = core.serialization.list(core.serialization.lazy(() => projectExtendedResponseAssetsItem));

export declare namespace ProjectExtendedResponseAssets {
  export type Raw = ProjectExtendedResponseAssetsItem.Raw[];
}
