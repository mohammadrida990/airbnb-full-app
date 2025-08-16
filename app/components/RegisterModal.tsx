"use client";

import { useCallback, useState } from "react";
import useRegisterModal from "../hooks/useRegisterModal";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import axios from "axios";
import Modal from "./Modal";
import Heading from "./Heading";
import Input from "./Input";
import toast from "react-hot-toast";
import Button from "./Button";
import { FcGoogle } from "react-icons/fc";
import { AiFillGithub } from "react-icons/ai";
import { signIn } from "next-auth/react";
import useLoginModal from "../hooks/useLoginModal";

const RegisterModal = () => {
  const loginModal = useLoginModal();
  const registerModel = useRegisterModal();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setIsLoading(true);

    axios
      .post("/api/register", data)
      .then(() => {
        toast.success("Success register");
        loginModal.onOpen();
        registerModel.onClose();
      })
      .catch((e) => {
        toast.error("some thing went wrong");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const toggle = useCallback(() => {
    registerModel.onClose();
    loginModal.onOpen();
  }, [loginModal, registerModel]);

  const bodyContent = (
    <div className="flex flex-col gap-4">
      <Heading title="Welcome to airbnb" subtitle="Create an account" />

      <Input
        id="email"
        label="email"
        disabled={isLoading}
        errors={errors}
        register={register}
        required
      />

      <Input
        id="name"
        label="name"
        disabled={isLoading}
        errors={errors}
        register={register}
        required
      />

      <Input
        id="password"
        label="password"
        disabled={isLoading}
        errors={errors}
        register={register}
        required
        type="password"
      />
    </div>
  );

  const footerContent = (
    <div className="flex flex-col gap-4 mt-3">
      <hr />

      <Button
        outline
        label="Continue with Google"
        icon={FcGoogle}
        onClick={() => signIn("google")}
      />

      <Button
        outline
        label="Continue with Github"
        icon={AiFillGithub}
        onClick={() => signIn("github")}
      />

      <div className="items-center mt-4 font-light text-neutral-500">
        <div className="flex flex-row justify-center items-center gap-2">
          <div>already have account</div>

          <div
            className="text-neutral-800 hover:underline cursor-pointer"
            onClick={toggle}
          >
            Login
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Modal
      disabled={isLoading}
      isOpen={registerModel.isOpen}
      title="Register"
      actionLabel="Continue"
      onClose={registerModel.onClose}
      onSubmit={handleSubmit(onSubmit)}
      body={bodyContent}
      footer={footerContent}
    />
  );
};

export default RegisterModal;
