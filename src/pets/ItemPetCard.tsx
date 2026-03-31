export type ItemPet = {
  id: string;
  name: string;
  castrated: boolean;
  health_issues?: string;
  birth?: Date;
  photos?: string[];
};

type Props = {
  item: ItemPet;
  onDelete: (id: string) => void;
  onUpdate: (item: ItemPet) => void;
};

export default function ItemPetCard({ item, onDelete, onUpdate }: Props) {
  return (
    <div className="card">
      <div className="card-body">
        <div className="mb-lg">
          <h3 className="text-xl font-semibold text-primary mb-sm">
            {item.name}
          </h3>
        </div>

        <img
          src={item.photos ? item.photos[0] : "anjos_dos_gatos_logo.jpg"}
        ></img>

        <div className="flex gap-sm">
          <button
            className="btn btn-danger btn-sm flex-1"
            onClick={() => onDelete(item.id)}
          >
            🗑️ Deletar
          </button>

          <button
            className="btn btn-secondary btn-sm flex-1"
            onClick={() => onUpdate(item)}
          >
            ✏️ Editar
          </button>
        </div>
      </div>
    </div>
  );
}
