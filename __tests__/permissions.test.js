import { canEditSurvey } from "../lib/permissions";

describe("canEditSurvey", () => {
  test("creator darf eigene umfrage bearbeiten", () => {
    const user = { uid: "user123" };
    const survey = { creatorId: "user123" };

    expect(canEditSurvey(user, survey)).toBe(true);
  });

  test("fremder user darf umfrage NICHT bearbeiten", () => {
    const user = { uid: "user456" };
    const survey = { creatorId: "user123" };

    expect(canEditSurvey(user, survey)).toBe(false);
  });

  test("nicht eingeloggter user darf nicht bearbeiten", () => {
    const survey = { creatorId: "user123" };

    expect(canEditSurvey(null, survey)).toBe(false);
  });

  test("fehlende survey daten -> false", () => {
    const user = { uid: "user123" };

    expect(canEditSurvey(user, null)).toBe(false);
  });
});