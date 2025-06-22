import { and, asc, desc, eq, ilike } from "drizzle-orm";
import { NeonDbError } from "@neondatabase/serverless";
import { comments } from "@/drizzle/schema";
import { NextRequest } from "next/server";
import { db } from "@/drizzle/db";

export default async function getRequest(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const resolvedPage = parseInt(searchParams.get("page") || "1", 10);
    const page = resolvedPage > 0 ? resolvedPage : 1;
    const resolvedLimit = parseInt(searchParams.get("limit") || "20", 10);
    const limit = resolvedLimit > 0 ? resolvedLimit : 20;
    const s = searchParams.get("s") || "";
    const sort = searchParams.get("sort");
    const order = searchParams.get("order");
    const comment = searchParams.get("comment");
    const post = searchParams.get("post");

    let orderBy;
    if (order === "asc") {
      if (sort && comments.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(comments[sort])];
      } else orderBy = [asc(comments.updatedAt)];
    } else {
      if (sort && comments.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(comments[sort])];
      } else orderBy = [desc(comments.updatedAt)];
    }

    const where = and(
      ilike(comments.content, `%${s}%`),
      post ? eq(comments.postId, post) : undefined,
      comment ? eq(comments.commentId, comment) : undefined
    );

    const data = await db.query.comments.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      columns: {
        userId: false,
        commentId: false,
      },
      with: {
        comments: {
          limit: 20,
          columns: {
            userId: false,
            commentId: false,
          },
          with: {
            user: {
              columns: {
                id: true,
                name: true,
                email: true,
                phone: true,
                image: true,
                regNo: true,
              },
            },
          },
        },
        user: {
          columns: {
            id: true,
            name: true,
            email: true,
            phone: true,
            image: true,
            regNo: true,
          },
        },
      },
    });
    const total = (
      await db.query.comments.findMany({ where, columns: { id: true } })
    ).length;
    const pages = Math.ceil(total / limit);
    const prevPage = page > 1;
    const nextPage = page < pages;
    return Response.json({ total, pages, page, nextPage, prevPage, data });
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data querying failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data query failed!", {
        status: 400,
      });
    }
    return new Response("Fetch failed!", { status: 500 });
  }
}
