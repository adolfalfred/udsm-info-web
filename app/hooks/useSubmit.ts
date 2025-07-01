import { useState } from "react";
import { toast } from "sonner";

export function useSubmit() {
  const [loading, setLoading] = useState(false);

  const submit = async (
    url: string,
    method: string,
    values: Record<string, unknown> | FormData
  ) => {
    setLoading(true);

    const isFormData = values instanceof FormData;

    const submitPromise = fetch(url, {
      method: method,
      headers: isFormData
        ? undefined // Don't set headers manually for FormData
        : {
            "Content-Type": "application/json",
          },
      credentials: "include",
      body: isFormData ? values : JSON.stringify(values),
    }).then(async (response) => {
      const data = await response.text();

      if (!response.ok) {
        throw new Error(data || "An error occurred");
      }

      return data;
    });

    try {
      const data = await toast.promise(submitPromise, {
        loading: "Submitting...",
        success: () => "Submitted Successfully",
        error: (error: Error) =>
          error.message || "An error occurred while submitting",
      });

      return { success: true, data };
    } catch (error) {
      throw new Error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading };
}
