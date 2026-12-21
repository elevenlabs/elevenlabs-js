import * as core from '../../core';
import {
  ProjectCreationMetaResponseModelStatus,
  projectCreationMetaResponseModelStatus,
} from './ProjectCreationMetaResponseModelStatus';
import { ProjectCreationMetaType, projectCreationMetaType } from './ProjectCreationMetaType';

export interface ProjectCreationMetaResponseModel {
  /** The progress of the project creation. */
  creationProgress: number;
  /** The status of the project creation action. */
  status: ProjectCreationMetaResponseModelStatus;
  type: ProjectCreationMetaType;
}
/**
 * zurg schema for the ProjectCreationMetaResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectCreationMetaResponseModel: core.serialization.Schema<
  any,
  ProjectCreationMetaResponseModel
> = core.serialization.object({
  creationProgress: core.serialization.property('creation_progress', core.serialization.number()),
  status: core.serialization.lazy(() => projectCreationMetaResponseModelStatus),
  type: core.serialization.lazy(() => projectCreationMetaType),
});
export const projectCreationMetaResponseModelResponse = projectCreationMetaResponseModel;
export const projectCreationMetaResponseModelRequest = projectCreationMetaResponseModel;
