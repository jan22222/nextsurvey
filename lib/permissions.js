export function canEditSurvey(user, survey) {
  if (!user) return false;
  if (!survey) return false;

  return survey.creatorId === user.uid;
}
