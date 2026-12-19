export const sendSuccess = (res, message, data = {}, status = 200) =>
  res.status(status).json({ success: true, message, data });

export const sendPaginated = (res, message, { data, pagination }) =>
  res.status(200).json({ success: true, message, data, pagination });

export const sendError = (res, status, message, errors = []) =>
  res.status(status).json({ success: false, message, errors });
