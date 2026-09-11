import type { Image } from "./Image";

type Props = {
  onUpload: (image: Image) => void;
};

function UploadInput({ onUpload }: Props) {
  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const newImage = {
      url: URL.createObjectURL(file),
      id: `temp+${new Date()}`,
      isNew: true,
      file: file,
    };

    onUpload(newImage);
  }

  return <input className="form-file-input" type="file" onChange={handleUpload} />;
}

export default UploadInput;
