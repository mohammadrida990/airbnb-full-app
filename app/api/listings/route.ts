import getCurrentUser from "@/app/actions/getCurrentUser";
import { prisma } from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.error();
  }

  const body = await req.json();

  const {
    title,
    description,
    imageSrc,
    category,
    roomCount,
    bathroomCount,
    location,
    price,
    guestCount,
  } = body;

  Object.keys(body).forEach((v: any) => {
    if (!body[v]) {
      NextResponse.error();
    }
  });

  const listing = await prisma.listing.create({
    data: {
      locationValue: location.value,
      title,
      description,
      imageSrc,
      category,
      guestCount,
      price: parseInt(price, 10),
      bathroomCount: bathroomCount,
      roomCount,
      userId: currentUser.id,
    },
  });

  return NextResponse.json(listing);
}
