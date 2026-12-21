import { describe, it, expect } from '@jest/globals';
import {
  testInvocationSummaryResponseModel,
  testInvocationSummaryResponseModelRequest,
  testInvocationSummaryResponseModelResponse,
} from '../../../../src/api/types/TestInvocationSummaryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TestInvocationSummaryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ranAgainstDraft', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit runsDivergedFromVersion', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit repeatCount', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cancelled', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      creditsUsed: 1,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit creditsUsed', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      totalPrice: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalPrice', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
    } as never;
    const wire = testInvocationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = testInvocationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      runsDivergedFromVersion: true,
      createdAtUnixSecs: 1,
      testRunCount: 1,
      passedCount: 1,
      failedCount: 1,
      pendingCount: 1,
      cancelledCount: 1,
      title: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      repeatCount: 1,
      cancelled: true,
      creditsUsed: 1,
      totalPrice: 1,
    } as unknown;
    expect(() => testInvocationSummaryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
