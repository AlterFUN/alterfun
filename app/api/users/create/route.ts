import { strapiClient } from "@/utils";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await strapiClient.collection("registered-users").create({
      did: body.did,
      email: body.email,
      wallet_address: body.wallet_address,
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 },
    );
  }
}
