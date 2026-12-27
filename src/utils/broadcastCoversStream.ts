/**
 * The newest archived video can be the video of the running stream even
 * though it was created BEFORE the stream's `createdAt`. That happens when a
 * stream drops and reconnects: Twitch keeps appending to the same video, but
 * the stream gets a newer start time.
 *
 * A video of a previous stream ended before the current stream started. The
 * video of the running stream is still growing, so it reaches past the start
 * of the stream. That is what tells them apart
 */
export const broadcastCoversStream = ({
  broadcastCreatedMs,
  lengthSeconds,
  streamStartMs,
}: {
  broadcastCreatedMs: number;
  lengthSeconds: number | null | undefined;
  streamStartMs: number;
}): boolean => {
  if (!Number.isFinite(broadcastCreatedMs)) return false;
  if (!Number.isFinite(streamStartMs)) return false;
  if (typeof lengthSeconds !== 'number' || !Number.isFinite(lengthSeconds)) {
    return false;
  }
  return broadcastCreatedMs + lengthSeconds * 1000 > streamStartMs;
};
