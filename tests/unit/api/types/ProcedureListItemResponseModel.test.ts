import { describe, it, expect } from '@jest/globals';
import {
  procedureListItemResponseModel,
  procedureListItemResponseModelRequest,
  procedureListItemResponseModelResponse,
} from '../../../../src/api/types/ProcedureListItemResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProcedureListItemResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = {
      procedureId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trigger', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referencedToolIds', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referencedKbIds', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referencedProcedureIds', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referencedDynamicVariables', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit writtenDynamicVariables', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderParentId', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = {
      procedureId: 'test-value',
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      hasDraft: true,
    } as never;
    const wire = procedureListItemResponseModelRequest.jsonOrThrow(value);
    const roundTripped = procedureListItemResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = {
      procedureId: 42,
      versionId: 'test-value',
      name: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      referencedToolIds: ['test-value'],
      referencedKbIds: ['test-value'],
      referencedProcedureIds: ['test-value'],
      referencedDynamicVariables: ['test-value'],
      writtenDynamicVariables: ['test-value'],
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
      hasDraft: true,
    } as unknown;
    expect(() => procedureListItemResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
