import { NextResponse } from "next/server";
import { signIn } from "@/auth";

export default async function postRequest(request: Request) {
  const { regNo, password } = await request.json();

  try {
    const user = await signIn("credentials", {
      regNo,
      password,
      redirect: false, // Important for API endpoints
    });

    if (user?.error)
      return NextResponse.json({ error: user.error }, { status: 401 });
    return NextResponse.json({ message: "Login successful" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
