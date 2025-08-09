

export const isNull = (field: any) => {
  return (
    field === undefined ||
    field === "undefined" ||
    field === "" ||
    field === null ||
    field === "null"
  );
};

export const paginationValues = ( pageNumber: any, pageSize: any) => {
  let page: any = pageNumber
  let limit: any = pageSize
  if (isNull(page) || page < 1) page = 1;
  else page = Number(page);

  if (isNull(limit) || limit < 1) limit = 20;
  else limit = Number(limit);

  const skip = (page - 1) * limit;
  return { page, limit, skip };
};