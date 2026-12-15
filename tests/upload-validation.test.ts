import test from "node:test";
import assert from "node:assert/strict";
import {
  declaredLengthIsSafe,
  hasSupportedVideoSignature,
  isGoogleResumableUploadUrl,
  isMultipartFormData,
  isSafePublicHttpsVideoUrl,
  readStreamWithLimit,
} from "../src/upload-validation.ts";

test("accepts multipart form data only when a boundary is present", () => {
  assert.equal(isMultipartFormData("multipart/form-data; boundary=abc123"), true);
  assert.equal(isMultipartFormData('multipart/form-data; boundary="abc-123"'), true);
  assert.equal(isMultipartFormData("multipart/form-data; charset=utf-8; boundary=abc123"), true);
  assert.equal(isMultipartFormData("application/json"), false);
  assert.equal(isMultipartFormData("multipart/form-data"), false);
  assert.equal(isMultipartFormData(null), false);
});

test("validates declared lengths without accepting malformed or oversized values", () => {
  assert.equal(declaredLengthIsSafe(null, 10), true);
  assert.equal(declaredLengthIsSafe("0", 10), true);
  assert.equal(declaredLengthIsSafe("10", 10), true);
  assert.equal(declaredLengthIsSafe("11", 10), false);
  assert.equal(declaredLengthIsSafe("-1", 10), false);
  assert.equal(declaredLengthIsSafe("1.5", 10), false);
  assert.equal(declaredLengthIsSafe("NaN", 10), false);
  assert.equal(declaredLengthIsSafe("9007199254740992", 10), false);
});

test("reads streams within limit and rejects oversized bodies", async () => {
  const ok = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array([1, 2]));
      controller.enqueue(new Uint8Array([3, 4]));
      controller.close();
    },
  });
  assert.deepEqual(Array.from(await readStreamWithLimit(ok, 4)), [1, 2, 3, 4]);
  const tooLarge = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array([1, 2, 3]));
      controller.enqueue(new Uint8Array([4, 5, 6]));
      controller.close();
    },
  });
  await assert.rejects(readStreamWithLimit(tooLarge, 5), RangeError);
});

test("checks actual MP4 and WebM file signatures, not just MIME labels", () => {
  const mp4 = new Uint8Array(16);
  mp4.set(new TextEncoder().encode("ftyp"), 4);
  const webm = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.equal(hasSupportedVideoSignature("video/mp4", mp4), true);
  assert.equal(hasSupportedVideoSignature("video/quicktime", mp4), true);
  assert.equal(hasSupportedVideoSignature("video/webm", webm), true);
  assert.equal(hasSupportedVideoSignature("video/mp4", webm), false);
  assert.equal(hasSupportedVideoSignature("image/png", mp4), false);
  assert.equal(hasSupportedVideoSignature("video/mp4", new Uint8Array(4)), false);
});

test("accepts only HTTPS YouTube resumable upload URLs", () => {
  assert.equal(isGoogleResumableUploadUrl("https://www.googleapis.com/upload/youtube/v3/videos?upload_id=abc"), true);
  assert.equal(isGoogleResumableUploadUrl("http://www.googleapis.com/upload/youtube/v3/videos?upload_id=abc"), false);
  assert.equal(isGoogleResumableUploadUrl("https://evil.example/upload/youtube/v3/videos?upload_id=abc"), false);
  assert.equal(isGoogleResumableUploadUrl("https://www.googleapis.com/other?upload_id=abc"), false);
  assert.equal(isGoogleResumableUploadUrl("https://www.googleapis.com/upload/youtube/v3/videos"), false);
});

test("rejects local, private, numeric and credential-bearing video URLs", () => {
  for (const url of [
    "http://example.com/video.mp4",
    "https://localhost/video.mp4",
    "https://foo.localhost/video.mp4",
    "https://127.0.0.1/video.mp4",
    "https://10.0.0.8/video.mp4",
    "https://192.168.1.2/video.mp4",
    "https://169.254.169.254/latest/meta-data",
    "https://100.64.0.1/video.mp4",
    "https://198.18.0.1/video.mp4",
    "https://224.0.0.1/video.mp4",
    "https://2130706433/video.mp4",
    "https://user:pass@example.com/video.mp4",
  ]) assert.equal(isSafePublicHttpsVideoUrl(url), false, url);
  assert.equal(isSafePublicHttpsVideoUrl("https://cdn.example.com/video.mp4"), true);
  assert.equal(isSafePublicHttpsVideoUrl("https://fcfashion.example/video.mp4"), true);
});
