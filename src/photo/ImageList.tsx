import type { Image } from "./Image";

type Props = {
  images: Image[];
  onDelete: (id: string) => void;
};

function ImageList({ images, onDelete }: Props) {
  async function handleDelete(id: string) {
    try {
      onDelete(id);
    } catch (error) {
      console.log(error); // nao sei ainda oq fazer, mas provavelmente um toast
    }
  }

  return (
    <div>
      <div className="photo-list">
        {images.map((img) => {
          if (img.toDelete == true) return;

          return (
            <div className="photo-item" key={img.id}>
              <img className="photo-preview" src={img.url} alt="Foto do pet" />
              <button className="btn btn-secondary photo-delete" onClick={() => handleDelete(img.id)}>
                Excluir
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageList;
