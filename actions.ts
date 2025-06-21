"use server";

export async function SubmitData(
  values: Record<string, unknown>,
  url: string,
  method: string
) {
  try {
    const response = await fetch(url, {
      method: method,
      headers: {
        contentType: "application/json",
      },
      credentials: "include",
      body: JSON.stringify(values),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    return { success: true, data: data };
  } catch (error) {
    throw new Error((error as Error).message);
  }
}

export async function FetchData(url: string){
  try{
    const response = await fetch(
      url,{
        method: "GET",
        headers: {
          contentType: "application/json",
        },
      }
    )

    const data = await response.json();

    if(!response.ok){
      throw new Error("An Error Occured While Fetching Data")
    }

    return {success: true, data: data}
  }catch(error) {
    throw new Error((error as Error).message)
  }
}