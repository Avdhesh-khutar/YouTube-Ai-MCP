export const MAX_AUTOMATED_REQUEST_BYTES = 48 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 47 * 1024 * 1024;
export const MAX_REMOTE_VIDEO_BYTES = 50 * 1024 * 1024;

export function isMultipartFormData(contentType: string | null): boolean {
  if (!contentType || !/^multipart\\/form-data(?:\\s*;|$)/i.test(contentType)) return false;
  return contentType.split(";").slice(1).some((parameter) =>
    /^\\s*boundary\\s*=\\s*(?:"[^"]+"|[^;\\s]+)\\s*$/i.test(parameter)
  );
}

export function declaredLengthIsSafe(value: string | null, maxBytes: number): boolean {
  if (value === null) return true;
  if (!/^\d+$/.test(value)) return false;
  const length = Number(value);
  return Number.isSafeInteger(length) && length >= 0 && length <= maxBytes;
}

export async function readStreamWithLimit(
  stream: ReadableStream<Uint8Array> | null,
  maxBytes: number,
): Promise<Uint8Array> {
  if (!stream) return new Uint8Array();
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel("Request body exceeds configured size limit").catch(() => undefined);
        throw new RangeError(`Request body exceeds the ${maxBytes}-byte limit.`);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

export function hasSupportedVideoSignature(contentType: string, bytes: Uint8Array): boolean {
  const mime = contentType.split(";")[0].trim().toLowerCase();
  if (bytes.byteLength < 12) return false;
  const ascii = (start: number, end: number) =>
    String.fromCharCode(...bytes.subarray(start, end));
  if (mime === "video/mp4" || mime === "video/quicktime" || mime === "video/x-m4v") {
    return ascii(4, 8) === "ftyp";
  }
  if (mime === "video/webm") {
    return bytes[0] === 0x1a && bytes[1] === 0x45 &&
      bytes[2] === 0xdf && bytes[3] === 0xa3;
  }
  return false;
}

export function isGoogleResumableUploadUrl(value: string | null): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      url.hostname === "www.googleapis.com" &&
      url.pathname === "/upload/youtube/v3/videos" &&
      Boolean(url.searchParams.get("upload_id"));
  } catch {
    return false;
  }
}

export function isSafePublicHttpsVideoUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password) return false;
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!hostname || hostname === "localhost" || hostname.endsWith(".localhost") ||
      hostname.endsWith(".local") || hostname.endsWith(".internal")) return false;
  if (hostname.includes(":") &&
      (hostname === "::1" || hostname === "::" || hostname.startsWith("fe80:") ||
       hostname.startsWith("fc") || hostname.startsWith("fd") ||
       hostname.startsWith("::ffff:"))) return false;
  if (/^\d+(?:\.\d+){0,3}$/.test(hostname) ||
      /^0x[0-9a-f]+$/i.test(hostname)) return false;
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname)) {
    const octets = hostname.split(".").map(Number);
    if (octets.some(n => n > 255) || octets[0] === 10 ||
        octets[0] === 127 || octets[0] === 0 || octets[0] >= 224 ||
        (octets[0] === 100 && octets[1] >= 64 && octets[1] <= 127) ||
        (octets[0] === 169 && octets[1] === 254) ||
        (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
        (octets[0] === 192 && (octets[1] === 0 || octets[1] === 2 || octets[1] === 168)) ||
        (octets[0] === 198 && (octets[1] === 18 || octets[1] === 19 || octets[1] === 51)) ||
        (octets[0] === 203 && octets[1] === 0 && octets[2] === 113)) return false;
  }
  return true;
}
