import { CanjaApiError } from "@cantilevr/canja-api-client";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAccount } from "@/features/account";
import { accountQuery } from "@/platform/access/account-query";
import { textsIn } from "@/platform/forms/translated-field";
import type { Language } from "@/platform/i18n/language";

type Texts = Record<string, string> | null;

type Translated = {
  name?: Texts;
  notes?: Texts;
};

export function useWineLanguages(accountId: string) {
  const queryClient = useQueryClient();
  const { t } = useTranslation("platform");
  const { languages } = useAccount(accountId);

  function sendable<Wine extends Translated>(wine: Wine): Wine {
    return {
      ...wine,
      name: textsIn(wine.name, languages),
      notes: textsIn(wine.notes, languages),
    };
  }

  async function afterRefusal(error: unknown) {
    if (!isLanguageUnused(error)) return error;

    await queryClient.refetchQueries({ queryKey: accountQuery(accountId).queryKey });
    return withLanguageNamed(error);
  }

  function withLanguageNamed(error: CanjaApiError) {
    return new CanjaApiError({
      status: error.status,
      code: error.code,
      params: error.params,
      fields: error.fields.map((refusal) =>
        refusal.code === UNUSED
          ? {
              ...refusal,
              params: { ...refusal.params, language: t(refusal.params.language as Language) },
            }
          : refusal,
      ),
      traceId: error.traceId,
      cause: error,
    });
  }

  return { sendable, afterRefusal };
}

const UNUSED = "listing.language.unused";

function isLanguageUnused(error: unknown): error is CanjaApiError {
  return error instanceof CanjaApiError && error.fields.some((refusal) => refusal.code === UNUSED);
}
