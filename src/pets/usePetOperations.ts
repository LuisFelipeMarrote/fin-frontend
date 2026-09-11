import { useState } from "react";
import { type ItemPet } from "./ItemPetCard";
import { PetService } from "./petService";
import { PhotoService } from "../photo/photoService";
import type { Image } from "../photo/Image";

export type ToastMessage = {
  message: string;
  type: "success" | "error";
};

export function usePetModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItemPet | null>(null);

  const openCreateModal = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openUpdateModal = (item: ItemPet) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return {
    isModalOpen,
    editingItem,
    openCreateModal,
    openUpdateModal,
    closeModal,
  };
}

export function useAdoptionModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [link, setLink] = useState<string | null>(null);

  const openModal = (link: string) => {
    setIsModalOpen(true);
    setLink(link);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setLink(null);
  };

  return {
    isModalOpen,
    link,
    openModal,
    closeModal,
  };
}

export function usePetOperations() {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreatePet = async (data: Omit<ItemPet, "id">) => {
    try {
      const newPet = await PetService.createPet(data);
      await handlePhotoPet(newPet.id, data.photos);
      showToast("Pet criado com sucesso!", "success");
      return true;
    } catch (error) {
      showToast("Erro ao criar pet", "error");
      return false;
    }
  };

  const handleUpdatePet = async (data: Omit<ItemPet, "id">, id: string) => {
    try {
      await PetService.updatePet(data, id);
      await handlePhotoPet(id, data.photos);
      showToast("Pet atualizado com sucesso!", "success");
      return true;
    } catch (error) {
      showToast("Erro ao atualizar pet", "error");
      return false;
    }
  };

  const handleDeletePet = async (id: string) => {
    try {
      await PetService.deletePet(id);

      showToast("Pet deletado com sucesso!", "success");
      return true;
    } catch (error) {
      showToast("Erro ao deletar pet", "error");
      return false;
    }
  };

  const handleAdoptionPet = async (id: string): Promise<string | null> => {
    try {
      const token = await PetService.generateAdoptionForm(id);

      return token;
    } catch (error) {
      showToast("Erro ao criar o formulario de adoção do pet", "error");
      return null;
    }
  };

  const handlePhotoPet = async (
    pet_id: string,
    photos: Image[]
  ): Promise<void> => {
    for (const photo of photos) {
      if (photo.isNew) {
        await PhotoService.save(pet_id, "pet", photo.file!);
        // res returns an id and url, I can add to the images later, but not now.
      }
      if (photo.toDelete) {
        await PhotoService.delete(photo.id);
      }
    }
  };

  return {
    toast,
    handleCreatePet,
    handleUpdatePet,
    handleDeletePet,
    handleAdoptionPet,
  };
}
