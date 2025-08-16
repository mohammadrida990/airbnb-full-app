"use client";

import React, { useCallback, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import Button from "./Button";

type ModalProps = {
  isOpen?: boolean;
  title: string;
  body?: React.ReactElement;
  footer?: React.ReactElement;
  actionLabel: string;
  disabled?: boolean;
  secondaryLabel?: string;
  secondaryAction?: () => void;
  onClose: () => void;
  onSubmit: () => void;
};

const Modal = ({
  actionLabel,
  onClose,
  onSubmit,
  title,
  body,
  disabled,
  footer,
  isOpen,
  secondaryAction,
  secondaryLabel,
}: ModalProps) => {
  const [showModal, setShowModal] = useState(isOpen);

  useEffect(() => {
    setShowModal(isOpen);
  }, [isOpen]);

  // const handleClose = useCallback(() => {
  //   if (disabled) {
  //     return;
  //   }

  //   setShowModal(false);

  //   setTimeout(() => {
  //     onClose();
  //   }, 300);
  // }, [disabled, onClose]);

  const handleSubmit = useCallback(() => {
    if (disabled) {
      return;
    }

    onSubmit();
  }, [disabled, onSubmit]);

  const handleSecondaryAction = useCallback(() => {
    if (disabled || !secondaryAction) {
      return;
    }

    secondaryAction();
  }, [disabled, secondaryAction]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className="z-50 fixed inset-0 flex justify-center items-center bg-neutral-800/70 outline-none focus:outline-none overflow-x-hidden overflow-y-autoauto">
        <div className="relative mx-auto my-6 w-full md:w-4/6 lg:w-3/6 xl:w-2/5 h-full md:h-auto lg:h-auto">
          <div
            className={`translate duration-300 h-full ${
              showModal
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            <div className="relative flex flex-col bg-white shadow-lg border-0 rounded-lg outline-none focus:outline-none w-full h-full md:h-auto lg:h-auto translate">
              <div className="relative flex justify-center items-center p-6 border-b-[1px] rounded-t">
                <button
                  className="left-9 absolute hover:opacity-70 p-1 border-0 transition"
                  onClick={onClose}
                >
                  <IoMdClose size={18} />
                </button>

                <div className="font-semibold text-lg">{title}</div>
              </div>

              <div className="relative flex-auto p-6">{body}</div>

              <div className="flex flex-col gap-2 p-6">
                <div className="flex flex-row items-center gap-4 w-full">
                  {secondaryLabel && handleSecondaryAction && (
                    <Button
                      outline
                      disabled={disabled}
                      label={secondaryLabel}
                      onClick={handleSecondaryAction}
                    />
                  )}

                  <Button
                    disabled={disabled}
                    label={actionLabel}
                    onClick={handleSubmit}
                  />
                </div>

                {footer}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
