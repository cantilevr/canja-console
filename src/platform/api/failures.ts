import { CanjaApiError } from "@cantilevr/canja-api-client";

export type { CanjaApiError };

export function isApiFailure(error: unknown): error is CanjaApiError {
  return error instanceof CanjaApiError;
}

export function isUnreachable(error: unknown) {
  return error instanceof CanjaApiError && (error.status === null || error.status >= 500);
}
