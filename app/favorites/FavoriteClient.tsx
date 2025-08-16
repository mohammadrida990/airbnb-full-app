"use client";

import { Listing } from "@prisma/client";
import { SafeUser } from "../types";
import Heading from "../components/Heading";
import Container from "../components/Container";
import ListingCard from "../components/ListingCard";

type FavoriteClientProps = {
  listings: Listing[];
  currentUser?: SafeUser | null;
};

const FavoriteClient = ({ listings, currentUser }: FavoriteClientProps) => {
  return (
    <Container>
      <Heading title="Favorites" subtitle="List of places you have favorited" />

      <div className="gap-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 xl:grid-cols-5 mt-10">
        {listings.map((item) => (
          <ListingCard
            key={item.id}
            data={item as any}
            currentUser={currentUser as SafeUser}
          />
        ))}
      </div>
    </Container>
  );
};

export default FavoriteClient;
