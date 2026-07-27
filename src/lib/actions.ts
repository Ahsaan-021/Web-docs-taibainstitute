"use server";

import { prisma } from "./prisma";
import { revalidatePath } from "next/cache";
import { auth } from "./auth";

async function requireAuth() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
}

export async function createHtmlTag(data: {
  name: string;
  description: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.htmlTag.create({ data });
  revalidatePath("/html");
  revalidatePath("/admin/html");
}

export async function updateHtmlTag(id: string, data: {
  name?: string;
  description?: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.htmlTag.update({ where: { id }, data });
  revalidatePath("/html");
  revalidatePath("/admin/html");
}

export async function deleteHtmlTag(id: string) {
  await requireAuth();
  await prisma.htmlTag.delete({ where: { id } });
  revalidatePath("/html");
  revalidatePath("/admin/html");
}

export async function createCssTopic(data: {
  title: string;
  description: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.cssTopic.create({ data });
  revalidatePath("/css");
  revalidatePath("/admin/css");
}

export async function updateCssTopic(id: string, data: {
  title?: string;
  description?: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.cssTopic.update({ where: { id }, data });
  revalidatePath("/css");
  revalidatePath("/admin/css");
}

export async function deleteCssTopic(id: string) {
  await requireAuth();
  await prisma.cssTopic.delete({ where: { id } });
  revalidatePath("/css");
  revalidatePath("/admin/css");
}

export async function createWordPressTopic(data: {
  title: string;
  description: string;
  imageUrl?: string;
  category?: string;
  week?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.wordPressTopic.create({ data });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
}

export async function updateWordPressTopic(id: string, data: {
  title?: string;
  description?: string;
  imageUrl?: string;
  category?: string;
  week?: string;
  order?: number;
  published?: boolean;
}) {
  await requireAuth();
  await prisma.wordPressTopic.update({ where: { id }, data });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
}

export async function deleteWordPressTopic(id: string) {
  await requireAuth();
  await prisma.wordPressTopic.delete({ where: { id } });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
}

export async function uploadMedia(formData: FormData) {
  await requireAuth();
  const file = formData.get("file") as File;
  if (!file) throw new Error("No file provided");

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = `${Date.now()}-${file.name}`;
  const path = `public/uploads/${filename}`;

  const fs = await import("fs/promises");
  await fs.writeFile(path, buffer);

  const media = await prisma.media.create({
    data: {
      filename: file.name,
      url: `/uploads/${filename}`,
      mimeType: file.type,
    },
  });

  revalidatePath("/admin/media");
  return media;
}

export async function deleteMedia(id: string) {
  await requireAuth();
  const media = await prisma.media.findUnique({ where: { id } });
  if (media) {
    const fs = await import("fs/promises");
    const filePath = `public${media.url}`;
    try {
      await fs.unlink(filePath);
    } catch {}
  }
  await prisma.media.delete({ where: { id } });
  revalidatePath("/admin/media");
}
