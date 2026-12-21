import { describe, it, expect } from '@jest/globals';
import {
  createProcedureRequestModel,
  createProcedureRequestModelRequest,
  createProcedureRequestModelResponse,
} from '../../../../src/api/types/CreateProcedureRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateProcedureRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = {
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trigger', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderParentId', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
    } as never;
    const wire = createProcedureRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
