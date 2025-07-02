import type { NextRequest } from "next/server";
import deleteRequest from "./delete";
import patchRequest from "./update";
import postRequest from "./post";
import getRequest from "./get";
import { auth } from "@/auth";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  return getRequest(request);
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  return postRequest(request);
}

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  return patchRequest(request);
}

export async function DELETE(request: NextRequest) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  return deleteRequest(request);
}
