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
      <div style={{ display: "flex", gap: 10 }}>
        {images.map((img) => {
          if (img.toDelete == true) return;

          return (
            <div key={img.id}>
              <img src={img.url} width={120} />
              <button onClick={() => handleDelete(img.id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageList;
