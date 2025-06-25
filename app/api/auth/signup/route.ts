import postRequest from "./post";

export const config = {
  api: {
    bodyParse: {
      sizeLimit: "3.9mb",
    },
  },
};

export async function POST(request: Request) {
  return postRequest(request);
}
