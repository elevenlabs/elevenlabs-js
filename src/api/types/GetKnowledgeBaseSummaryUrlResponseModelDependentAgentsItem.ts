import * as core from '../../core';
import {
  DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier,
  dependentAvailableAgentIdentifier,
} from './DependentAvailableAgentIdentifier';
import {
  DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier,
  dependentUnknownAgentIdentifier,
} from './DependentUnknownAgentIdentifier';

export type GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem =
  | GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Available
  | GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Unknown;

export namespace GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem {
  export interface Available extends _DependentAvailableAgentIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier {
    type: 'unknown';
  }
}

export const getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () => dependentAvailableAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => dependentUnknownAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItemResponse =
  getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem;
export const getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItemRequest =
  getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem;
