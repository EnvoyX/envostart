export const allowedRoles = ["SUPERADMIN", "ADMIN"];
export const BlogStatus = {
  ALL: "ALL",
  PUBLIC: "PUBLIC",
  PRIVATE: "PRIVATE",
} as const;

export type BlogStatus = (typeof BlogStatus)[keyof typeof BlogStatus];

export const SortedByStatus = {
  ASC: "ASC",
  DESC: "DESC",
} as const;

export type SortedByStatus = (typeof SortedByStatus)[keyof typeof SortedByStatus];
