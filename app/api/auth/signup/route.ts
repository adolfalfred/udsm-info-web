import postRequest from "./post";

export async function POST(request: Request) {
  return postRequest(request);
}
