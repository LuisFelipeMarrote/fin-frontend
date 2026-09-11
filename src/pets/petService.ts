import { api } from "../api/baseApi";
import { type ItemPet } from "./ItemPetCard";

export class PetService {
  static async createPet(
    petData: Omit<ItemPet, "id" | "adopt">
  ): Promise<ItemPet> {
    // throw new Error("Not implemented yet");
    try {
      const res = await api.post(`/pets`, { ...petData });

      if (res.status !== 200) {
        throw new Error("Failed to register new pet.");
      }

      const registeredPet: Omit<ItemPet, "adopt"> = await res.data;

      return {
        id: registeredPet.id,
        name: registeredPet.name,
        gender: registeredPet.gender,
        castrated: registeredPet.castrated,
        birth: registeredPet.birth,
      };
    } catch (error) {
      console.error("Error creating cat:", error);
      throw error;
    }
  }

  static async addPetPhoto(id: string, buffer: any): Promise<void> {
    try {
      const res = await api.post(`/photos`, {
        image: buffer,
        resource: "pet",
        resource_id: id,
      });

      if (res.status !== 201) {
        throw new Error("Failed to upload pet photo");
      }
    } catch (error) {
      console.error("Error uploading pet photo:", error);
      throw error;
    }
  }

  static async deletePetPhoto(id: string): Promise<void> {
    try {
      const res = await api.delete(`/photo/${id}`);

      if (res.status !== 204) {
        throw new Error("Failed to delete pet photo");
      }
    } catch (error) {
      console.error("Error deleting pet photo:", error);
      throw error;
    }
  }

  static async getAllPets(
    page: number,
    pageSize: number
  ): Promise<{ items: ItemPet[]; meta: any }> {
    try {
      const res = await api.get(`/pets?page=${page}&pageSize=${pageSize}`);

      if (res.status !== 200) {
        throw new Error(`Failed to fetch /pets: ${res.statusText}`);
      }

      const data: any = await res.data;
      return {
        items: data.data.map((pet: any) => ({
          id: pet.id,
          name: pet.name,
          gender: pet.gender,
          castrated: pet.castrated,
          birth: pet.birth,
          photos: pet.photos,
          adopt: pet.adopt,
        })),
        meta: data.meta,
      };
    } catch (error) {
      console.error("Error fetching pets:", error);
      throw error;
    }
  }

  static async getAvailablePets(
    page: number,
    pageSize: number
  ): Promise<{ items: ItemPet[]; meta: any }> {
    try {
      const res = await api.get(
        `/pets/available?page=${page}&pageSize=${pageSize}`
      );

      if (res.status !== 200) {
        throw new Error(`Failed to fetch /pets/available: ${res.statusText}`);
      }

      const data: any = await res.data;
      return {
        items: data.data.map((pet: any) => ({
          id: pet.id,
          name: pet.name,
          gender: pet.gender,
          castrated: pet.castrated,
          birth: pet.birth,
          photos: pet.photos,
          adopt: pet.adopt,
        })),
        meta: data.meta,
      };
    } catch (error) {
      console.error("Error fetching pets:", error);
      throw error;
    }
  }

  static async getNeedsCastrationPets(
    page: number,
    pageSize: number
  ): Promise<{ items: ItemPet[]; meta: any }> {
    try {
      const today = new Date();
      const last_year = new Date(
        new Date().setFullYear(today.getFullYear() - 1)
      )
        .toISOString()
        .split("T")[0];
      const res = await api.get(
        `/pets/needs-castration?date=${last_year}&page=${page}&pageSize=${pageSize}`
      );
      if (res.status !== 200) {
        throw new Error(
          `Failed to fetch /pets/needs-castration: ${res.statusText}`
        );
      }

      const data: any = await res.data;
      return {
        items: data.data.map((pet: any) => ({
          id: pet.id,
          name: pet.name,
          gender: pet.gender,
          castrated: pet.castrated,
          birth: pet.birth,
          photos: pet.photos,
          adopt: pet.adopt,
        })),
        meta: data.meta,
      };
    } catch (error) {
      console.error("Error fetching pets:", error);
      throw error;
    }
  }

  static async generateAdoptionForm(id: string): Promise<string> {
    try {
      const res = await api.post(`/adoption-form-requests`, { pet_id: id });

      if (res.status !== 200) {
        throw new Error("Failed to generate pet adoption form");
      }
      const token = await res.data;
      return token;
    } catch (error) {
      console.error("Error updating cat:", error);
      throw error;
    }
  }

  static async updatePet(
    petData: Omit<ItemPet, "id">,
    id: string
  ): Promise<void> {
    try {
      const res = await api.put(`/pets/${id}`, { ...petData, id });

      if (res.status !== 200) {
        const errMsg = await res.statusText;
        throw new Error(errMsg || "Failed to update pet");
      }
    } catch (error) {
      console.error("Error updating pet:", error);
      throw error;
    }
  }

  static async deletePet(id: string): Promise<void> {
    try {
      // const res = await api.delete(`/pets/${id}`);

      // if (res.status !== 204) {
      //   throw new Error(`Failed to delete pet: ${res.statusText}`);
      // }
      console.log("DELETANDO ID: ", id);
    } catch (error) {
      console.error("Error deleting pet:", error);
      throw error;
    }
  }
}
