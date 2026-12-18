import * as core from '../../core';
import { TestToolResultModelStatus, testToolResultModelStatus } from './TestToolResultModelStatus';

export interface TestToolResultModel {
  status?: TestToolResultModelStatus;
  reason?: string;
  toAgent?: string;
  toNode?: string;
}
/**
 * zurg schema for the TestToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const testToolResultModel: core.serialization.Schema<any, TestToolResultModel> =
  core.serialization.object({
    status: core.serialization.lazy(() => testToolResultModelStatus).optional(),
    reason: core.serialization.string().optional(),
    toAgent: core.serialization.property('to_agent', core.serialization.string().optional()),
    toNode: core.serialization.property('to_node', core.serialization.string().optional()),
  });
export const testToolResultModelResponse = testToolResultModel;
export const testToolResultModelRequest = testToolResultModel;
