import { describe, it, expect } from '@jest/globals';
import {
  canvasPlacement,
  canvasPlacementRequest,
  canvasPlacementResponse,
} from '../../../../src/api/types/CanvasPlacement';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CanvasPlacement', () => {
  it('round-trips fully populated', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit xRelative', () => {
    const value = {
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit yRelative', () => {
    const value = {
      xRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scaleX', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scaleY', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pivotX', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pivotY', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit skewX', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit skewY', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cropTop', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cropRight', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cropBottom', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropLeft: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cropLeft', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      flipX: true,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit flipX', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipY: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit flipY', () => {
    const value = {
      xRelative: 1,
      yRelative: 1,
      scaleX: 1,
      scaleY: 1,
      pivotX: 1,
      pivotY: 1,
      skewX: 1,
      skewY: 1,
      cropTop: 1,
      cropRight: 1,
      cropBottom: 1,
      cropLeft: 1,
      flipX: true,
    } as never;
    const wire = canvasPlacementRequest.jsonOrThrow(value);
    const roundTripped = canvasPlacementResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
