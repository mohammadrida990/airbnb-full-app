import getCurrentUser from "@/app/actions/getCurrentUser";
import getListingById from "@/app/actions/getListingById";
import ClientOnly from "@/app/components/ClientOnly";
import ListingClient from "./ListingClient";
import getReservations from "@/app/actions/getReservations";

const ListingPage = async ({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) => {
  const listingId = (await params).listingId;

  const listing = await getListingById(listingId);
  const currentUser = await getCurrentUser();
  const reservation = await getReservations(listingId);

  return (
    <ClientOnly>
      <ListingClient
        listing={listing}
        currentUser={currentUser}
        reservations={reservation}
      />
    </ClientOnly>
  );
};

export default ListingPage;
