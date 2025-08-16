import { imagekit } from "@/app/libs/imagekit";
import { NextResponse } from "next/server";

export async function GET() {
  const authParams = imagekit.getAuthenticationParameters();
  return NextResponse.json(authParams);
}
