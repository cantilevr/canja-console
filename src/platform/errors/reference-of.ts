import type { CanjaApiError } from "@cantilevr/canja-api-client";
import { causedByConsole } from "./caused-by-console";
import { isUnreachable } from "@/platform/api/failures";
import { hasSentence } from "@/platform/i18n/text-for";

export function referenceOf(error: CanjaApiError) {
  return showsReference(error) ? error.traceId : null;
}

function showsReference(error: CanjaApiError) {
  return isUnreachable(error) || causedByConsole(error) || !hasSentence(error.code);
}
