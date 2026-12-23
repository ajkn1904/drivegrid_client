const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_BASE_API_URL ||
  process.env.BASE_API_URL ||
  "http://localhost:5000/api";

interface ServerFetchOptions extends RequestInit {
  accessToken?: string;
}

const serverFetchHelper = async (
  endpoint: string,
  options: ServerFetchOptions = {}
): Promise<Response> => {
  const { accessToken, headers, ...rest } = options;

  return fetch(`${BACKEND_API_URL}${endpoint}`, {
    ...rest,
    credentials: "include",
    headers: {
      ...(rest.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(headers || {}),
    },
  });
};

export const serverFetch = {
  get: (endpoint: string, options?: ServerFetchOptions) =>
    serverFetchHelper(endpoint, { ...options, method: "GET" }),
  post: (endpoint: string, options?: ServerFetchOptions) =>
    serverFetchHelper(endpoint, { ...options, method: "POST" }),
  put: (endpoint: string, options?: ServerFetchOptions) =>
    serverFetchHelper(endpoint, { ...options, method: "PUT" }),
  patch: (endpoint: string, options?: ServerFetchOptions) =>
    serverFetchHelper(endpoint, { ...options, method: "PATCH" }),
  delete: (endpoint: string, options?: ServerFetchOptions) =>
    serverFetchHelper(endpoint, { ...options, method: "DELETE" }),
};
