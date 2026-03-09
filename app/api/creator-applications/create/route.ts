import { strapiClient } from "@/utils";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await strapiClient.collection("creator-applications").create({
      name: body.name,
      username: body.username,
      email: body.email,
      youtube: body.youtube,
      twitch: body.twitch,
      twitter: body.twitter,
      bio: body.bio,
      category: body.category,
      image: body.image,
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
