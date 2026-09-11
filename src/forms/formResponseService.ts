import { api } from "../api/baseApi";
import type {
  AdoptionFormPayload,
  ItemFormResponse,
} from "./ItemAdoptionFormResponseCard";

export default class formResponseService {
  static async get(): Promise<ItemFormResponse<AdoptionFormPayload>[]> {
    try {
      const res = await api.get(`/form-responses/received`, {});

      if (res.status !== 200) {
        throw new Error(
          `Failed to post /form-responses/received: ${res.statusText}`
        );
      }

      const data: any = await res.data;
      return data.data.map((form_response: any) => ({
        id: form_response.id,
        payload: form_response.payload,
        status: form_response.status,
      }));
    } catch (error) {
      console.error("Error form response:", error);
      throw error;
    }
  }

  static async accept(id: string): Promise<void> {
    try {
      const res = await api.post(`/form-responses/${id}/accept`);

      if (res.status !== 201) {
        // const errMsg = await res.text();
        throw new Error("Failed to accept form response");
      }
    } catch (error) {
      console.error("Error accepting form response:", error);
      throw error;
    }
  }

  static async reject(id: string): Promise<void> {
    try {
      const res = await api.post(`/form-responses/${id}/reject`);

      if (res.status !== 201) {
        // const errMsg = await res.text();
        throw new Error("Failed to accept form response");
      }
    } catch (error) {
      console.error("Error accepting form response:", error);
      throw error;
    }
  }
}
