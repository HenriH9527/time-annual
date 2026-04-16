import { NextRequest, NextResponse } from "next/server";
import { uploadFile } from "@/lib/minio";
import { auth } from "@/lib/auth"; // import our better-auth instance

export async function POST(request: NextRequest) {
  try {
    // Authenticate the request
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const folder = formData.get("folder") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Convert Web File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Default mime type mapping if unavailable
    const mimeType = file.type || 'application/octet-stream';
    
    // Upload standard file to our minIO 
    const url = await uploadFile(buffer, file.name, mimeType, undefined, folder || undefined);

    return NextResponse.json({ url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
