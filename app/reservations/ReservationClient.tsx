"use client";
import React, { useCallback, useState } from "react";
import { SafeUser } from "../types";
import { Reservation } from "@prisma/client";
import { useRouter } from "next/navigation";
import Container from "../components/Container";
import Heading from "../components/Heading";
import axios from "axios";
import toast from "react-hot-toast";
import ListingCard from "../components/ListingCard";

type ReservationClientProps = {
  reservations: Reservation[];
  currentUser?: SafeUser | null;
};

const ReservationClient = ({
  currentUser,
  reservations,
}: ReservationClientProps) => {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState("");

  const onCancel = useCallback(
    (id: string) => {
      setDeletingId(id);

      axios
        .delete(`/api/reservations/${id}`)
        .then(() => {
          toast.success("Reservation cancelled");

          router.refresh();
        })
        .catch((error: any) => {
          toast.error("some thing went wrong");
        })
        .finally(() => {
          setDeletingId("");
        });
    },
    [router]
  );

  return (
    <Container>
      <Heading title="Reservations" subtitle="Books on your" />

      <div className="gap-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 xl:grid-cols-5 mt-10">
        {reservations.map((item) => (
          <ListingCard
            key={item.id}
            data={(item as any)?.listing}
            reservation={item}
            actionId={item.id}
            onAction={onCancel}
            disabled={deletingId === item.id}
            actionLabel="Cancel guest reservation"
            currentUser={currentUser as SafeUser}
          />
        ))}
      </div>
    </Container>
  );
};

export default ReservationClient;
