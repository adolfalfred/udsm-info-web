import { NextResponse } from "next/server";
import { signOut } from "@/auth";

export default async function postRequest() {
  try {
    await signOut({ redirect: false });
    return NextResponse.json({ message: "Logout successful" }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
