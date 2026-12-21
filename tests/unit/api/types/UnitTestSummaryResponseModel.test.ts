import { describe, it, expect } from '@jest/globals';
import {
  unitTestSummaryResponseModel,
  unitTestSummaryResponseModelRequest,
  unitTestSummaryResponseModelResponse,
} from '../../../../src/api/types/UnitTestSummaryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestSummaryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entityType', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderParentId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderPath', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit childrenCount', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      conversationInitiationSource: 'unknown',
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationSource', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
    } as never;
    const wire = unitTestSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = unitTestSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      lastUpdatedAtUnixSecs: 1,
      type: 'llm',
      entityType: 'test',
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      conversationInitiationSource: 'unknown',
    } as unknown;
    expect(() => unitTestSummaryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
