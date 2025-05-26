"use client";
import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";

interface props {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  buttonText?: string;
  buttonClassName?: string;
}

export default function WebModal({ title, children,icon, buttonText, buttonClassName }: props) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleOpen = () => {
    onOpen();
  };

  return (
    <>
        <div
          className={`${buttonClassName}`}
          onClick={() => handleOpen()}
        >{icon}
          {buttonText && <span>{buttonText}</span>}
        </div>
      <Modal backdrop="blur" isOpen={isOpen} onClose={onClose}>
        <ModalContent className="bg-[#404040]">
          <ModalHeader className="flex flex-col gap-1 pb-0">{title}</ModalHeader>
          <ModalBody>{children}</ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
