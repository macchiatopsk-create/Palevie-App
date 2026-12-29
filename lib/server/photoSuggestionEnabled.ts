export function photoSuggestionEnabled() {
  return process.env.PALEVIE_AI_ENABLED==="true"&&Boolean(process.env.OPENAI_API_KEY&&process.env.OPENAI_VISION_MODEL)&&Number(process.env.PALEVIE_AI_MONTHLY_CALL_CAP)>0&&Number(process.env.PALEVIE_AI_MONTHLY_BUDGET_USD)>0;
}
