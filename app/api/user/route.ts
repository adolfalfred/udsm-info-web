import type { NextRequest } from "next/server";
import getRequest from "./get";
import { auth } from "@/auth";

export async function GET(request: NextRequest) {
  // const session = await auth();
  // if (!session) return new Response("Login to continue!", { status: 401 });
  return getRequest(request);
}
