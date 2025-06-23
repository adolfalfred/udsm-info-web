import deleteRequest from "./delete";
import patchRequest from "./update";
import getRequest from "./get";
import { auth } from "@/auth";

export async function GET(
  _request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  const { id } = await props.params;
  return getRequest(id);
}

export async function PATCH(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return new Response("Login to continue!", { status: 401 });
  const { id } = await props.params;
  return patchRequest(request, id);
}

export async function DELETE(
  _request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session || !session.user?.id)
    return new Response("Login to continue!", { status: 401 });
  const { id } = await props.params;
  if (session.user.id === id)
    return new Response("You can't delete yourself!", { status: 400 });
  return deleteRequest(id);
}
