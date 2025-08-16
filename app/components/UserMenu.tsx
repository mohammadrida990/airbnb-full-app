"use client";

import React, { useCallback, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import Avatar from "./Avatar";
import MenuItem from "./MenuItem";
import useRegisterModal from "../hooks/useRegisterModal";
import useLoginModal from "../hooks/useLoginModal";
import { signOut } from "next-auth/react";
import { SafeUser } from "../types";
import useRentModal from "../hooks/useRentModal";
import { useRouter } from "next/navigation";

type UserMenuProps = {
  currentUser?: SafeUser | null;
};

const UserMenu = ({ currentUser }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const registerModal = useRegisterModal();
  const rentModal = useRentModal();
  const loginModal = useLoginModal();
  const router = useRouter();

  const toggleOpen = useCallback(() => {
    setIsOpen((v) => !v);
  }, []);

  const onRent = useCallback(() => {
    if (!currentUser) {
      return loginModal.onOpen();
    }

    rentModal.onOpen();
  }, [currentUser, loginModal, rentModal]);

  return (
    <div className="relative">
      <div className="flex flex-row items-center gap-3">
        <div
          onClick={onRent}
          className="hidden md:block hover:bg-neutral-100 px-4 py-3 rounded-full font-semibold text-sm transition cursor-pointer"
        >
          Airbnb your home
        </div>

        <div
          onClick={toggleOpen}
          className="flex flex-row items-center gap-3 hover:shadow-md p-4 md:px-2 md:py-1 border-neutral-200 rounded-full transition cursor-pointer"
        >
          <AiOutlineMenu />

          <div className="hidden md:block">
            <Avatar src={currentUser?.image} />
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="top-12 right-0 absolute bg-white shadow-md rounded-xl w-[40vw] md:w-3/4 overflow-hidden text-sm">
          <div className="flex flex-col cursor-pointer">
            {currentUser ? (
              <>
                <MenuItem
                  label="My trips"
                  onClick={() => router.push("/trips")}
                />

                <MenuItem
                  label="My favorites"
                  onClick={() => router.push("/favorites")}
                />

                <MenuItem
                  label="My properties"
                  onClick={() => router.push("/properties")}
                />

                <MenuItem
                  label="My reservations"
                  onClick={() => router.push("/reservations")}
                />

                <MenuItem
                  label="Airbnb my home"
                  onClick={() => rentModal.onOpen()}
                />

                <hr />

                <MenuItem label="Logout" onClick={() => signOut()} />
              </>
            ) : (
              <>
                <MenuItem
                  label="Login"
                  onClick={() => {
                    loginModal.onOpen();
                  }}
                />

                <MenuItem
                  label="Signup"
                  onClick={() => {
                    registerModal.onOpen();
                  }}
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
