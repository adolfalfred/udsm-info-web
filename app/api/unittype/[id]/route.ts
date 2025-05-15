import deleteRequest from "./delete";
import patchRequest from "./update";
import getRequest from "./get";
import { auth } from "@/auth";

export async function GET(
  _request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const newId = Number(params.id);
  if (isNaN(newId)) return new Response(`Invalid id!`, { status: 400 });
  return getRequest(newId);
}

export async function PATCH(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  const params = await props.params;
  const newId = Number(params.id);
  if (isNaN(newId)) return new Response(`Invalid id!`, { status: 400 });
  return patchRequest(request, newId);
}

export async function DELETE(
  _request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  const params = await props.params;
  const newId = Number(params.id);
  if (isNaN(newId)) return new Response(`Invalid id!`, { status: 400 });
  return deleteRequest(newId);
}
