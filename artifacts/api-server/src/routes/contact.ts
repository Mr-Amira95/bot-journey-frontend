import { Router, type IRouter } from "express";
import { db, contactSubmissionsTable, insertContactSubmissionSchema } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = insertContactSubmissionSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid submission data. Please check all fields." });
    return;
  }

  try {
    const [submission] = await db
      .insert(contactSubmissionsTable)
      .values(parsed.data)
      .returning({ id: contactSubmissionsTable.id });

    req.log.info({ submissionId: submission.id }, "Contact form submission saved");
    res.status(201).json({ id: submission.id, message: "Thank you! We'll be in touch within 1 business day." });
  } catch (err) {
    req.log.error({ err }, "Failed to save contact submission");
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

export default router;
