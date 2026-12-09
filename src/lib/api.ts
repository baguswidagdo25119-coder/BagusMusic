import { NextRequest, NextResponse } from "next/server";

export type CrudActions<T> = {
  list?: (req: NextRequest) => Promise<NextResponse>;
  get?: (id: string) => Promise<NextResponse>;
  create?: (req: NextRequest) => Promise<NextResponse>;
  update?: (id: string, req: NextRequest) => Promise<NextResponse>;
  remove?: (id: string, req: NextRequest) => Promise<NextResponse>;
};

export function crudRoute(actions: CrudActions<any>) {
  async function handler(req: NextRequest, context: { params: Promise<{ id?: string }> }) {
    const { searchParams } = new URL(req.url);
    const params = await context.params;
    const id = params.id;

    if (req.method === "GET") {
      if (id && actions.get) return actions.get(id);
      if (actions.list) return actions.list(req);
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }
    if (req.method === "POST") {
      if (actions.create) return actions.create(req);
      return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
    }
    if (req.method === "PATCH") {
      if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
      if (actions.update) return actions.update(id, req);
      return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
    }
    if (req.method === "DELETE") {
      if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
      if (actions.remove) return actions.remove(id, req);
      return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
    }
    return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
  }

  return { GET: handler, POST: handler, PATCH: handler, DELETE: handler };
}

export function listResponse(data: any[], total: number, page: number, pageSize: number) {
  return NextResponse.json({
    success: true,
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

export function okResponse(data: any, message = "OK") {
  return NextResponse.json({ success: true, message, data });
}

export function errResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status });
}
