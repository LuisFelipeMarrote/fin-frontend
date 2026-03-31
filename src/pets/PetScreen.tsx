import { useCallback, useEffect, useState } from "react";
import ItemPetCard, { type ItemPet } from "./ItemPetCard";
import CatFormModal from "./PetFormModal";
import { PetService } from "./petService";
import { usePetModal, usePetOperations } from "./usePetOperations";
import "./petStyles.css";

export default function PetScreen() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "notAdopted" | "needsCastration"
  >("all");
  const [items, setItems] = useState<ItemPet[]>([]);
  const {
    isModalOpen,
    editingItem,
    openCreateModal,
    openUpdateModal,
    closeModal,
  } = usePetModal();
  const [meta, setMeta] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 1,
  });
  const { toast, handleCreatePet, handleUpdatePet, handleDeletePet } =
    usePetOperations();

  const handleDelete = async (id: string) => {
    const success = await handleDeletePet(id);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const handleCreate = async (data: Omit<ItemPet, "id">) => {
    const success = await handleCreatePet(data);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const handleUpdate = async (data: Omit<ItemPet, "id">, id: string) => {
    const success = await handleUpdatePet(data, id);
    if (success) {
      await loadItems(meta.page);
    }
  };

  const loadItems = useCallback(
    async (page: number) => {
      try {
        let response;
        if (activeFilter === "notAdopted") {
          response = await PetService.getAvailablePets(page, meta.pageSize);
        } else if (activeFilter === "needsCastration") {
          response = await PetService.getNeedsCastrationPets(
            page,
            meta.pageSize
          );
        } else {
          response = await PetService.getAllPets(page, meta.pageSize);
        }
        setItems(response.items);
        setMeta(response.meta);
      } catch (err) {
        console.log(err);
      }
    },
    [activeFilter, meta.pageSize]
  );

  useEffect(() => {
    loadItems(meta.page);
  }, [loadItems]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= meta.totalPages) {
      loadItems(newPage);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-xl">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-sm">Meus Pets</h2>
          <p className="text-secondary">Gerencie informações dos seus pets</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <span className="mr-sm">➕</span>
          Adicionar Pet
        </button>
      </div>
      <div className="flex gap-sm mb-lg">
        <button
          className={`btn ${
            activeFilter === "all" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("all");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Todos
        </button>
        <button
          className={`btn ${
            activeFilter === "notAdopted" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("notAdopted");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Não adotados
        </button>
        <button
          className={`btn ${
            activeFilter === "needsCastration" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => {
            setActiveFilter("needsCastration");
            setMeta({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
          }}
        >
          Precisa castrar
        </button>
      </div>
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <div className="grid grid-auto-fit">
        {items.map((item) => (
          <ItemPetCard
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onUpdate={openUpdateModal}
          />
        ))}
      </div>

      {items.length === 0 && (
        <div className="card text-center p-xl">
          <h3 className="text-xl font-semibold text-primary mb-sm">
            Nenhum pet cadastrado
          </h3>
          <p className="text-secondary mb-lg">
            Comece adicionando seu primeiro pet!
          </p>
          <button className="btn btn-primary" onClick={openCreateModal}>
            Adicionar Primeiro pet
          </button>
        </div>
      )}

      <div className="pagination">
        <button
          className="btn btn-secondary"
          onClick={() => handlePageChange(meta.page - 1)}
          disabled={meta.page === 1}
        >
          Anterior
        </button>
        <span>
          Página {meta.page} de {meta.totalPages}
        </span>
        <button
          className="btn btn-secondary"
          onClick={() => handlePageChange(meta.page + 1)}
          disabled={meta.page === meta.totalPages}
        >
          Próxima
        </button>
      </div>

      <CatFormModal
        visible={isModalOpen}
        onClose={closeModal}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        item={editingItem}
      />
    </div>
  );
}
