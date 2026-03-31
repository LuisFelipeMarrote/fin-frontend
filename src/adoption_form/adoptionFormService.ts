import { api } from "../api/baseApi";

export class AdoptionFormService {
  static async submitForm(token: string, formData: any) {
    try {
      const res = await api.post(`/form-response/${token}`, {
        payload: formData,
      });

      if (res.status !== 200) {
        throw new Error(
          `Failed to post /form-response/${token}: ${res.statusText}`
        );
      }

      return { success: true };
    } catch (error) {
      console.error("Error post adoption form:", error);
      return { success: false };
    }
  }

  static async getTokenData(token: string | undefined): Promise<any> {
    try {
      if (!token) throw new Error("No token provided");
      const res = await api.get(`/form-requests/${token}`);

      if (res.status !== 200) {
        throw new Error(
          `Failed to fetch /form-requests/${token}: ${res.statusText}`
        );
      }

      const data = await res.data;
      return data;
    } catch (error) {
      console.error("Error fetching pets:", error);
      throw error;
    }
  }
}
