import React from "react";
import ClientOnly from "../components/ClientOnly";
import EmptyState from "../components/EmptyState";
import getFavorites from "../actions/geFavorites";
import getCurrentUser from "../actions/getCurrentUser";
import FavoriteClient from "./FavoriteClient";

const FavoritesPage = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return (
      <ClientOnly>
        <EmptyState title="Unauthotized" subtitle="Please login" />
      </ClientOnly>
    );
  }

  const favorites = await getFavorites();

  if (favorites && favorites.length === 0) {
    return (
      <ClientOnly>
        <EmptyState
          title="No favorites found"
          subtitle="Looks like you dont have favorites"
        />
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <FavoriteClient listings={favorites} currentUser={currentUser} />
    </ClientOnly>
  );
};

export default FavoritesPage;
