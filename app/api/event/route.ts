import type { NextRequest } from "next/server";
import postRequest from "./post";
import getRequest from "./get";
import { auth } from "@/auth";

export const config = {
  api: {
    bodyParse: {
      sizeLimit: "3.9mb",
    },
  },
};

export async function GET(request: NextRequest) {
  return getRequest(request);
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  return postRequest(request);
}
