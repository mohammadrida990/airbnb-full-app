"use client";

import { Listing } from "@prisma/client";
import { SafeUser } from "../types";
import Container from "../components/Container";
import Heading from "../components/Heading";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ListingCard from "../components/ListingCard";

type PropertiesClientProps = {
  listings: Listing[];
  currentUser?: SafeUser | null;
};

const PropertiesClient = ({ currentUser, listings }: PropertiesClientProps) => {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState("");

  const onCancel = useCallback(
    (id: string) => {
      setDeletingId(id);

      axios
        .delete(`/api/listings/${id}`)
        .then(() => {
          toast.success("Listing deleting");

          router.refresh();
        })
        .catch((error) => {
          toast.error(error?.response?.data?.error);
        })
        .finally(() => {
          setDeletingId("");
        });
    },
    [router]
  );

  return (
    <Container>
      <Heading title="Properties" subtitle="List of properties" />

      <div className="gap-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 xl:grid-cols-5 mt-10">
        {listings.map((item) => (
          <ListingCard
            key={item.id}
            data={item}
            actionId={item.id}
            onAction={onCancel}
            disabled={deletingId === item.id}
            actionLabel="Delete property"
            currentUser={currentUser as SafeUser}
          />
        ))}
      </div>
    </Container>
  );
};

export default PropertiesClient;
