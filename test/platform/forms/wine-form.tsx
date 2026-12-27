import { addWine, type AddWineRequest, schemas } from "@cantilevr/canja-api-client";
import { render } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { useState } from "react";
import type { DefaultValues } from "react-hook-form";
import { CanjaForm } from "@/platform/forms/canja-form";
import { type CanjaFormState, type Checks, useCanjaForm } from "@/platform/forms/use-canja-form";
import { api, API_URL } from "@/platform/testing/api";

export const ACCOUNT_ID = "0f8fad5b-d9cb-469f-a165-70867728950e";

export const WINES_PATH = `/accounts/${ACCOUNT_ID}/cellar/wines`;

type Fields = (form: CanjaFormState<AddWineRequest>) => React.ReactNode;

type Props = {
  fields: Fields;
  defaults?: DefaultValues<AddWineRequest>;
  isSaving?: boolean;
  checks?: Checks<AddWineRequest>;
};

function WineForm({ fields, defaults = {}, isSaving = false, checks }: Props) {
  const form = useCanjaForm({
    schema: schemas.AddWineBody,
    defaults: { grapes: [], offers: [], ...defaults },
    action: { run: (values) => addWine(ACCOUNT_ID, values), pending: isSaving },
    checks,
  });

  return (
    <CanjaForm form={form}>
      {fields(form)}
      <button type="submit">Save</button>
      <button type="button" onClick={form.discard}>
        Discard
      </button>
    </CanjaForm>
  );
}

export function renderWineForm(fields: Fields, options: Omit<Props, "fields"> = {}) {
  render(<WineForm fields={fields} {...options} />);
}

export function recordAdds() {
  const sent: AddWineRequest[] = [];

  api.use(
    http.post(`${API_URL}${WINES_PATH}`, async ({ request }) => {
      sent.push((await request.json()) as AddWineRequest);
      return HttpResponse.json({});
    }),
  );

  return sent;
}

type SuggestingProps = {
  values: string[];
  onTyped?: (typed: string) => void;
  children: (suggesting: {
    suggestions: string[];
    onTyped: (typed: string) => void;
  }) => React.ReactNode;
};

export function Suggesting({ values, onTyped = () => {}, children }: SuggestingProps) {
  const [typed, setTyped] = useState("");
  const start = typed.trim().toLocaleLowerCase();

  return children({
    suggestions:
      start === "" ? [] : values.filter((value) => value.toLocaleLowerCase().startsWith(start)),
    onTyped: (text) => {
      setTyped(text);
      onTyped(text);
    },
  });
}
