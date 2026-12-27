import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { broadcastCoversStream } from './broadcastCoversStream.ts';

const HOUR = 3600 * 1000;
const streamStartMs = Date.parse('2026-12-27T10:00:00Z');

describe('broadcastCoversStream', () => {
  it('should accept a video that started earlier and is still growing', () => {
    // stream reconnected: the video started 3h before the new stream start
    assert.equal(
      broadcastCoversStream({
        broadcastCreatedMs: streamStartMs - 3 * HOUR,
        lengthSeconds: 3 * 3600 + 20 * 60,
        streamStartMs,
      }),
      true,
    );
  });

  it('should reject the video of a previous stream', () => {
    // it ended 2 hours before the current stream started
    assert.equal(
      broadcastCoversStream({
        broadcastCreatedMs: streamStartMs - 6 * HOUR,
        lengthSeconds: 4 * 3600,
        streamStartMs,
      }),
      false,
    );
  });

  it('should reject a video that ended exactly at the stream start', () => {
    assert.equal(
      broadcastCoversStream({
        broadcastCreatedMs: streamStartMs - HOUR,
        lengthSeconds: 3600,
        streamStartMs,
      }),
      false,
    );
  });

  it('should reject when the length is unknown', () => {
    for (const lengthSeconds of [null, undefined, Number.NaN]) {
      assert.equal(
        broadcastCoversStream({
          broadcastCreatedMs: streamStartMs - HOUR,
          lengthSeconds,
          streamStartMs,
        }),
        false,
      );
    }
  });

  it('should reject invalid dates', () => {
    assert.equal(
      broadcastCoversStream({
        broadcastCreatedMs: Number.NaN,
        lengthSeconds: 1000,
        streamStartMs,
      }),
      false,
    );
    assert.equal(
      broadcastCoversStream({
        broadcastCreatedMs: streamStartMs - HOUR,
        lengthSeconds: 1000,
        streamStartMs: Number.NaN,
      }),
      false,
    );
  });
});
