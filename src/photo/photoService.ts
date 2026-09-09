import { api } from "../api/baseApi";

export class PhotoService {
  static async save(
    resource_id: string,
    resource: string,
    file: Blob
  ): Promise<{ id: string; url: string }> {
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("resource_id", resource_id);
      formData.append("resource", resource);

      console.log(formData);
      const res = await api.post(`/photos`, formData);

      if (res.status !== 200) {
        throw new Error(`Failed to post in /photos: ${res.statusText}`);
      }

      const data: { id: string; url: string } = await res.data;
      return data;
    } catch (error) {
      console.error("Error saving image:", error);
      throw error;
    }
  }

  static async delete(id: string): Promise<null> {
    try {
      const res = await api.delete(`/photos/${id}`);

      if (res.status !== 204) {
        throw new Error(`Failed to delete in /photos/${id}: ${res.statusText}`);
      }
      return;
    } catch (error) {
      console.error("Error deleting photo:", error);
      throw error;
    }
  }
}
