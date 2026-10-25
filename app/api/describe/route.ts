import { NextRequest } from "next/server";
import { descriptionSchema } from "@/lib/schemas/describe";
import { apiAuthHeaders } from "@/lib/api-auth";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = descriptionSchema.safeParse(body);

  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.issues[0].message }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/v1/describe`,
    {
      method: "POST",
      headers: { 
        ...apiAuthHeaders(),
        "Content-Type": "application/json" 
      },
      body: JSON.stringify(parsed.data),
    }
  );

  if (!res.ok) {
    return new Response(
      JSON.stringify({ error: `Backend error: ${res.status}` }),
      { status: res.status, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(res.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
