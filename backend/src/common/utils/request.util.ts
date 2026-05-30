export function getRequestPath(request: { originalUrl?: string; url?: string }) {
  return request.originalUrl ?? request.url ?? "/";
}
