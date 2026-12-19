import { ZodError } from 'zod';

/**
 * validate({ params, query, body }) parses each part with its Zod schema.
 * Results go to req.validated (req.query is read-only in Express 5).
 */
export const validate = (schemas) => (req, res, next) => {
  const issues = [];
  req.validated = {};
  for (const [part, schema] of Object.entries(schemas)) {
    const result = schema.safeParse(req[part] ?? {});
    if (result.success) req.validated[part] = result.data;
    else issues.push(...result.error.issues.map((i) => ({ ...i, path: [part, ...i.path] })));
  }
  if (issues.length) throw new ZodError(issues);
  next();
};
