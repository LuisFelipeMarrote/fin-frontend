export type ItemFormResponse<T> = {
  id: string;
  payload: T;
  status: string;
};

export type AdoptionFormPayload = {
  owner: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  pet: {
    name: string;
    definitiveName?: string;
    photo?: {
      url: string;
      id: string;
    };
  };
};

type Props = {
  item: ItemFormResponse<AdoptionFormPayload>;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
};

export default function ItemAdoptionFormResponseCard({
  item,
  onAccept,
  onReject,
}: Props) {
  return (
    <div className="card">
      <div className="card-header flex justify-between items-center">
        <h3 className="card-title">{item.payload.pet.name}</h3>
      </div>
      <div className="card-body">
        <div className="response-details">
          <div className="flex-1">
            <h4 className="text-secondary font-semibold mb-md">
              Informação do Adotante
            </h4>
            <p>
              <strong>Nome:</strong> {item.payload.owner.name}
            </p>
            <p>
              <strong>Email:</strong> {item.payload.owner.email}
            </p>
            <p>
              <strong>Celular:</strong> {item.payload.owner.phone}
            </p>
            <p>
              <strong>Endereço:</strong> {item.payload.owner.address}
            </p>
          </div>

          <div className="flex-1">
            <h4 className="text-secondary font-semibold mb-md">
              Informação do Pet
            </h4>
            <p>
              <strong>Nome provisório:</strong> {item.payload.pet.name}
            </p>
            <p>
              <strong>Nome definitivo:</strong>{" "}
              {item.payload.pet.definitiveName || "Não alterado"}
            </p>
            <p>
              {item.payload.pet.photo ? (
                <img
                  className="response-photo"
                  loading="lazy"
                  src={item.payload.pet.photo.url}
                  alt={`Foto de ${item.payload.pet.name}`}
                />
              ) : (
                "Sem foto"
              )}
            </p>
          </div>
        </div>
        <div className="flex gap-sm mt-lg">
          <button className="btn btn-success" onClick={() => onAccept(item.id)}>
            Aceitar
          </button>
          <button className="btn btn-danger" onClick={() => onReject(item.id)}>
            Rejeitar
          </button>
        </div>
      </div>
    </div>
  );
}
