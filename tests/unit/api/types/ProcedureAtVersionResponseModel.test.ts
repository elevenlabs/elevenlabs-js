import { describe, it, expect } from '@jest/globals';
import {
  procedureAtVersionResponseModel,
  procedureAtVersionResponseModelRequest,
  procedureAtVersionResponseModelResponse,
} from '../../../../src/api/types/ProcedureAtVersionResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProcedureAtVersionResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    } as never;
    const wire = procedureAtVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureAtVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = {
      procedureId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    } as never;
    const wire = procedureAtVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureAtVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trigger', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    } as never;
    const wire = procedureAtVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureAtVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderParentId', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    } as never;
    const wire = procedureAtVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureAtVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
    } as never;
    const wire = procedureAtVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureAtVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = {
      procedureId: 42,
      versionId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    } as unknown;
    expect(() => procedureAtVersionResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
