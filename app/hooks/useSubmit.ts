import { useState } from "react";
import { toast } from "sonner";

export function useSubmit() {
  const [loading, setLoading] = useState(false);
  const submit = async (
    url: string,
    method: string,
    values: Record<string, unknown>
  ) => {
    setLoading(true);

    const submitPromise = fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(values),
    }).then(async (response) => {
      const data = await response.text();

      if (!response.ok) {
        throw new Error(data || "An error occurred");
      }

      return data;
    });
    try {
      const data = toast.promise(submitPromise, {
        loading: "Submitting...",
        success: () => "Submitted Successfully",
        error: (error: any) =>
          error.message || "An error occurred while submitting",
      });
      return { success: true, data: data };
    } catch (error) {
      throw new Error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading };
}
