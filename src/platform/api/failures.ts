import { LumeApiError } from "@cantilevr/canja-api-client";

export type { LumeApiError };

export function isApiFailure(error: unknown): error is LumeApiError {
  return error instanceof LumeApiError;
}

export function isUnreachable(error: unknown) {
  return error instanceof LumeApiError && (error.status === null || error.status >= 500);
}
