import { api } from "../api/baseApi";
import { type ItemPet } from "./ItemPetCard";

export class PetService {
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
          castrated: pet.castrated,
          health_issues: pet.health_issues,
          birth: pet.birth,
          photos: pet.photos,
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
          castrated: pet.castrated,
          health_issues: pet.health_issues,
          birth: pet.birth,
          photos: pet.photos,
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
          castrated: pet.castrated,
          health_issues: pet.health_issues,
          birth: pet.birth,
          photos: pet.photos,
        })),
        meta: data.meta,
      };
    } catch (error) {
      console.error("Error fetching pets:", error);
      throw error;
    }
  }

  static async createPet(petData: Omit<ItemPet, "id">): Promise<ItemPet> {
    throw new Error("Not implemented yet");
    // try {
    //   const res = await fetch(API_BASE_URL, {
    //     method: "POST",
    //     credentials: "include",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(catData),
    //   });

    //   if (!res.ok) {
    //     const errMsg = await res.text();
    //     throw new Error(errMsg || "Failed to create cat");
    //   }

    //   const createdCat = await res.json();
    //   return {
    //     id: pet.id
    //     name: pet.name
    //     castrated: pet.castrated
    //     health_issues: pet.health_issues
    //     birth: pet.birth
    //   };
    // } catch (error) {
    //   console.error("Error creating cat:", error);
    //   throw error;
    // }
  }

  static async updatePet(
    petData: Omit<ItemPet, "id">,
    id: string
  ): Promise<void> {
    try {
      const res = await api.put(`/pets/${id}`, { ...petData, id });

      if (res.status !== 200) {
        const errMsg = await res.text();
        throw new Error(errMsg || "Failed to update pet");
      }
    } catch (error) {
      console.error("Error updating cat:", error);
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
