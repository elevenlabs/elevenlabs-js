import * as core from '../../core';

export const GetWorkspacePlanParamsSmbToolType = {
  GetWorkspacePlan: 'get_workspace_plan',
} as const;

export type GetWorkspacePlanParamsSmbToolType =
  (typeof GetWorkspacePlanParamsSmbToolType)[keyof typeof GetWorkspacePlanParamsSmbToolType];

export const getWorkspacePlanParamsSmbToolType: core.serialization.Schema<
  any,
  GetWorkspacePlanParamsSmbToolType
> = core.serialization.stringLiteral('get_workspace_plan');
