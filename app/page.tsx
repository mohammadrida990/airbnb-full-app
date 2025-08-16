import getCurrentUser from "./actions/getCurrentUser";
import ClientOnly from "./components/ClientOnly";
import Container from "./components/Container";
import EmptyState from "./components/EmptyState";
import ListingCard from "./components/ListingCard";
import getListings, { GetListingsParams } from "./hooks/getListing";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<GetListingsParams>;
}) {
  const {
    userId,
    category,
    bathroomCount,
    endDate,
    guestCount,
    locationValue,
    roomCount,
    startDate,
  } = await searchParams;

  const listings = await getListings({
    userId,
    category,
    bathroomCount,
    endDate,
    guestCount,
    locationValue,
    roomCount,
    startDate,
  });

  const currentUser = await getCurrentUser();

  if (listings && listings.length === 0) {
    return (
      <ClientOnly>
        <EmptyState showReset />
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <Container>
        <div className="gap-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 xl:grid-cols-5 pt-24">
          {listings.map((item) => (
            <ListingCard
              key={item.id}
              data={item}
              currentUser={currentUser}
            ></ListingCard>
          ))}
        </div>
      </Container>
    </ClientOnly>
  );
}
