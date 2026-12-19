export const paginate = ({ page, limit }) => ({ skip: (page - 1) * limit, take: limit });

export const pageResult = (data, total, { page, limit }) => ({
  data,
  pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
});
