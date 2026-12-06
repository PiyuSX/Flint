export const HTTP_METHODS = [
    {method: "GET", color: "text-emerald-500"},
    {method: "POST", color: "text-amber-500"},
    {method: "PUT", color: "text-blue-500"},
    {method: "PATCH", color: "text-purple-500"},
    {method: "DELETE", color: "text-purple-500"}

] as const;

export type HttpMethod = (typeof HTTP_METHODS)[number]["method"];



 