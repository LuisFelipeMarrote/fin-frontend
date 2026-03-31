import { useState } from "react";
import { type ItemPet } from "./ItemPetCard";
import { PetService } from "./petService";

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
    setEditingItem(null);
  };

  return {
    isModalOpen,
    editingItem,
    openCreateModal,
    openUpdateModal,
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
      await PetService.createPet(data);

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

  return {
    toast,
    handleCreatePet,
    handleUpdatePet,
    handleDeletePet,
  };
}
