"use client";
import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@heroui/react";

interface props {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  buttonText?: string;
  buttonClassName?: string;
  handleClose?: () => void;
}

export default function WebModal({
  title,
  children,
  icon,
  buttonText,
  buttonClassName,
  handleClose,
}: props) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleOpen = () => {
    onOpen();
  };

  const defaultHandleClose = () => {
    onClose();
  };

  return (
    <>
      <div className={`${buttonClassName}`} onClick={() => handleOpen()}>
        {icon}
        {buttonText && <span>{buttonText}</span>}
      </div>
      <Modal backdrop="blur" isOpen={isOpen} onClose={handleClose || defaultHandleClose}>
        <ModalContent className="bg-[#404040]">
          <ModalHeader className="flex flex-col gap-1 pb-0">
            {title}
          </ModalHeader>
          <ModalBody>{children}</ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
