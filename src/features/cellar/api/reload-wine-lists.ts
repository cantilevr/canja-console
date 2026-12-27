import { getListWinesQueryKey } from "@cantilevr/canja-api-client";
import type { QueryClient } from "@tanstack/react-query";

export function reloadWineLists(queryClient: QueryClient, accountId: string) {
  return queryClient.invalidateQueries({
    queryKey: getListWinesQueryKey(accountId),
    refetchType: "all",
  });
}
