import { toast } from "sonner";

export function useDelete() {
    const deleteFn = async (
        url: string,
      ) => {
        const deletePromise = fetch(url, {
          method: "DELETE",
          credentials: "include",
        }).then(async (response) => {
          const data = await response.text();
    
          if (!response.ok) {
            throw new Error(data || "An error occurred");
          }
    
          return data;
        });
    
        try {
          const data = await toast.promise(deletePromise, {
            loading: "Deleting...",
            success: () => "Deleted Successfully",
            error: (error: Error) =>
              error.message || "An error occurred while deleting",
          });
    
          return { success: true, data };
        } catch (error) {
          throw new Error((error as Error).message);
        }
      };
    
      return { deleteFn };
}