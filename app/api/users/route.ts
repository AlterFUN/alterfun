import { strapiClient } from "@/utils";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await strapiClient.fetch("registered-users", {
      method: "GET",
    });
    const result = await users.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 },
    );
  }
}
