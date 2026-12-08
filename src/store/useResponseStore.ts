import { create } from "zustand";
import { persist } from "zustand/middleware"


type ApiResponse = {
    id: string;
    status: number;
    body: string;
}


type ResponseStore = {
    responses: ApiResponse[];
    saveResponse: (id: string, response: Omit<ApiResponse, "id">) => void;
}

export const useResponseStore = create<ResponseStore>()(
    persist(
        (set) => ({
            responses: [],

            saveResponse: (id, response) =>
                set((state) => {
                    const exists = state.responses.some((item) => item.id === id);

                    if (exists) {
                        return {
                            responses: state.responses.map((item) =>
                              item.id === id
                              ? {...item, ...response} : item
                        )
                        }
                    }

                    //in case of first time clicked
                    return {
                        responses: [
                            ...state.responses,
                            {
                                id,
                                ...response,
                            }
                        ]
                    }
                })
        }),
        {
            name: "flint-responses"
        }
    )
)