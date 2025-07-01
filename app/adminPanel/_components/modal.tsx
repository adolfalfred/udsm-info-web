"use client";
import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
} from "@heroui/react";

interface props {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  buttonText?: string;
  buttonClassName?: string;
  handleClose?: () => void;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

export default function WebModal({
  title,
  children,
  icon,
  buttonText,
  buttonClassName,
  handleClose,
  isOpen,
  onOpen,
  onClose,
}: props) {
  return (
    <>
      {onOpen ? (
        <div className={`${buttonClassName}`} onClick={onOpen}>
          {icon}
          {buttonText && <span>{buttonText}</span>}
        </div>
      ) : (
        <div className={`${buttonClassName}`}>
          {icon}
          {buttonText && <span>{buttonText}</span>}
        </div>
      )}
      <Modal
        backdrop="blur"
        isOpen={isOpen}
        onClose={onClose || handleClose}
        // closeOnOverlayClick={true}
        // closeOnEsc={true}
      >
        <ModalContent className="bg-[#404040] max-w-2xl w-full">
          <ModalHeader className="flex flex-col gap-1 pb-0">
            {title}
          </ModalHeader>
          <ModalBody>{children}</ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
