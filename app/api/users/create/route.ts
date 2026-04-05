import { strapiClient } from "@/utils";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Check if user already exists to prevent duplicates
    const existing = await strapiClient.collection("registered-users").find({
      filters: {
        email: body.email,
      },
    });
    
    if (existing?.data && existing.data.length > 0) {
      // User already exists, return existing user
      return NextResponse.json(existing.data[0]);
    }
    
    // Create new user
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
