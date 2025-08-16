import getCurrentUser from "@/app/actions/getCurrentUser";
import { prisma } from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

interface IParams {
  listingId: string;
}
type Params = {
  params: Promise<{ listingId: IParams }>;
};
export async function POST(
  req: Request,
  {
    params,
  }: {
    params: Promise<{ listingId: IParams }>;
  }
) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.error();
  }

  const listingId = (await params).listingId;

  if (!listingId || typeof listingId !== "string") {
    throw new Error("Invalid id");
  }

  const favoriteIds = [...(currentUser.favoriteIds || [])];

  favoriteIds.push(listingId);

  const user = await prisma.user.update({
    where: {
      id: currentUser.id,
    },
    data: {
      favoriteIds,
    },
  });

  return NextResponse.json(user);
}

export async function DELETE(req: Request, { params }: Params) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.error();
  }

  const listingId = (await params).listingId;

  if (!listingId || typeof listingId !== "string") {
    throw new Error("Invalid id");
  }

  let favoriteIds = [...(currentUser.favoriteIds || [])];

  favoriteIds = favoriteIds.filter((id) => id !== listingId);

  const user = await prisma.user.update({
    where: {
      id: currentUser.id,
    },
    data: {
      favoriteIds,
    },
  });

  return NextResponse.json(user);
}
