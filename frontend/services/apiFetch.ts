const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export const apiFetch = async (
  url: string,
  options: RequestInit = {},
): Promise<Response> => {
  const formData = options.body instanceof FormData;

  try {
    const res = await fetch(`${API_BASE_URL}${url}`, {
      method: options.method,
      headers: {
        ...(!formData && { "Content-type": "application/json" }),
      },
      body: options.body,
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}: ${res}`);
    }

    return res;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
