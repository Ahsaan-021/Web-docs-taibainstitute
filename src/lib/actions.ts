"use server";

import { prisma } from "./prisma";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

async function requireAuth() {
  const secret = new TextEncoder().encode(process.env.AUTH_SECRET || 'fallback-secret-change-me');
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session')?.value;
  if (!session) throw new Error("Unauthorized");
  try {
    await jwtVerify(session, secret);
  } catch {
    throw new Error("Unauthorized");
  }
}

export async function createHtmlTag(data: {
  name: string;
  description: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
  imageUrl?: string;
  videoUrl?: string;
  showInHeader?: boolean;
}) {
  await requireAuth();
  await prisma.htmlTag.create({ data });
  revalidatePath("/html");
  revalidatePath("/admin/html");
  revalidatePath("/");
}

export async function updateHtmlTag(id: string, data: {
  name?: string;
  description?: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
  imageUrl?: string;
  videoUrl?: string;
  showInHeader?: boolean;
}) {
  await requireAuth();
  const clean = { ...data, imageUrl: data.imageUrl || null, videoUrl: data.videoUrl || null };
  await prisma.htmlTag.update({ where: { id }, data: clean });
  revalidatePath("/html");
  revalidatePath("/admin/html");
  revalidatePath("/");
}

export async function deleteHtmlTag(id: string) {
  await requireAuth();
  await prisma.htmlTag.delete({ where: { id } });
  revalidatePath("/html");
  revalidatePath("/admin/html");
  revalidatePath("/");
}

export async function createCssTopic(data: {
  title: string;
  description: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
  imageUrl?: string;
  videoUrl?: string;
  showInHeader?: boolean;
}) {
  await requireAuth();
  await prisma.cssTopic.create({ data });
  revalidatePath("/css");
  revalidatePath("/admin/css");
  revalidatePath("/");
}

export async function updateCssTopic(id: string, data: {
  title?: string;
  description?: string;
  codeExample?: string;
  category?: string;
  order?: number;
  published?: boolean;
  imageUrl?: string;
  videoUrl?: string;
  showInHeader?: boolean;
}) {
  await requireAuth();
  const clean = { ...data, imageUrl: data.imageUrl || null, videoUrl: data.videoUrl || null };
  await prisma.cssTopic.update({ where: { id }, data: clean });
  revalidatePath("/css");
  revalidatePath("/admin/css");
  revalidatePath("/");
}

export async function deleteCssTopic(id: string) {
  await requireAuth();
  await prisma.cssTopic.delete({ where: { id } });
  revalidatePath("/css");
  revalidatePath("/admin/css");
  revalidatePath("/");
}

export async function createWordPressTopic(data: {
  title: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  category?: string;
  week?: string;
  order?: number;
  published?: boolean;
  showInHeader?: boolean;
}) {
  await requireAuth();
  await prisma.wordPressTopic.create({ data });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
  revalidatePath("/");
}

export async function updateWordPressTopic(id: string, data: {
  title?: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  category?: string;
  week?: string;
  order?: number;
  published?: boolean;
  showInHeader?: boolean;
}) {
  await requireAuth();
  const clean = { ...data, imageUrl: data.imageUrl || null, videoUrl: data.videoUrl || null };
  await prisma.wordPressTopic.update({ where: { id }, data: clean });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
  revalidatePath("/");
}

export async function deleteWordPressTopic(id: string) {
  await requireAuth();
  await prisma.wordPressTopic.delete({ where: { id } });
  revalidatePath("/wordpress");
  revalidatePath("/admin/wordpress");
  revalidatePath("/");
}

export async function uploadMedia(formData: FormData) {
  await requireAuth();
  const file = formData.get("file") as File;
  if (!file) throw new Error("No file provided");

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");
  const dataUrl = `data:${file.type};base64,${base64}`;

  const media = await prisma.media.create({
    data: {
      filename: file.name,
      url: dataUrl,
      mimeType: file.type,
    },
  });

  revalidatePath("/admin/media");
  return media;
}

export async function deleteMedia(id: string) {
  await requireAuth();
  await prisma.media.delete({ where: { id } });
  revalidatePath("/admin/media");
}

export async function createNavTab(data: { label: string; href: string; icon?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.navTab.create({ data });
  revalidatePath("/admin/tabs");
}

export async function updateNavTab(id: string, data: { label?: string; href?: string; icon?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.navTab.update({ where: { id }, data });
  revalidatePath("/admin/tabs");
}

export async function deleteNavTab(id: string) {
  await requireAuth();
  await prisma.navTab.delete({ where: { id } });
  revalidatePath("/admin/tabs");
}

export async function createLink(data: { title: string; url: string; category?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.link.create({ data });
  revalidatePath("/admin/links");
}

export async function updateLink(id: string, data: { title?: string; url?: string; category?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.link.update({ where: { id }, data });
  revalidatePath("/admin/links");
}

export async function deleteLink(id: string) {
  await requireAuth();
  await prisma.link.delete({ where: { id } });
  revalidatePath("/admin/links");
}

export async function createTailwindTopic(data: { title: string; description: string; codeExample?: string; category?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.tailwindTopic.create({ data });
  revalidatePath("/tailwind"); revalidatePath("/admin/tailwind"); revalidatePath("/");
}

export async function updateTailwindTopic(id: string, data: { title?: string; description?: string; codeExample?: string; category?: string; order?: number; published?: boolean }) {
  await requireAuth();
  await prisma.tailwindTopic.update({ where: { id }, data });
  revalidatePath("/tailwind"); revalidatePath("/admin/tailwind"); revalidatePath("/");
}

export async function deleteTailwindTopic(id: string) {
  await requireAuth();
  await prisma.tailwindTopic.delete({ where: { id } });
  revalidatePath("/tailwind"); revalidatePath("/admin/tailwind"); revalidatePath("/");
}