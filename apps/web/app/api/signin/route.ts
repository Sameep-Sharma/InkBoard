import { BACKEND_URL } from "../../config";

export async function POST(request: Request) {
  const credentials = await request.json();
  const response = await fetch(`${BACKEND_URL}/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  return Response.json(await response.json(), {
    status: response.status,
  });
}
