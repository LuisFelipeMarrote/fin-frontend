import type { Image } from "./Image";
import ImageList from "./ImageList";
import UploadInput from "./UploadInput";

type Props = {
  images: Image[];
  onChange: (images: Image[]) => void;
};

function PhotoManager({ images, onChange }: Props) {
  const onUpload = (newImage: Image) => {
    onChange([...images, newImage]);
  };

  const onDelete = (id: string) => {
    onChange(
      images.map((img) => {
        if (img.id === id) img.toDelete = true;
        return img;
      })
    );
  };

  return (
    <>
      <ImageList images={images} onDelete={onDelete} />
      <UploadInput onUpload={onUpload} />
    </>
  );
}

export default PhotoManager;
