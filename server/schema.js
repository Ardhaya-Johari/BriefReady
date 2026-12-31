const { z } = require("zod");

const analysisSchema = z.object({
  projectTitle: z.string(),
  summary: z.string(),

  confirmed: z.array(
    z.object({
      requirement: z.string(),
      evidence: z.string(),
    })
  ),

  unclear: z.array(
    z.object({
      requirement: z.string(),
      reason: z.string(),
    })
  ),

  missing: z.array(z.string()),

  questions: z.array(
    z.object({
      question: z.string(),
      priority: z.enum(["High", "Medium", "Low"]),
      reason: z.string(),
    })
  ),

  checklist: z.array(z.string()),
  brief: z.string(),
});

module.exports = { analysisSchema };