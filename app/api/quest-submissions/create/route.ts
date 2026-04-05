import { NextResponse } from 'next/server';
import { auth } from '@/server/auth';

const STRAPI_BASE = (
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337/api'
).replace(/\/api$/, '');
const STRAPI_URL = `${STRAPI_BASE}/api`;
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || '';

export async function POST(req: Request) {
  try {
    // Must be authenticated
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const questDocumentId = formData.get('questDocumentId') as string;
    const userDocumentId = formData.get('userDocumentId') as string;
    const submission_link = formData.get('submission_link') as string;
    const email = formData.get('email') as string;
    const notes = formData.get('notes') as string | null;
    const file = formData.get('file') as File | null;

    if (!questDocumentId || !userDocumentId || !submission_link || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    // ── 1. Upload file to Strapi (optional) ───────────────────────────────
    let fileId: number | null = null;

    if (file && file.size > 0) {
      const uploadForm = new FormData();
      uploadForm.append('files', file, file.name);

      const uploadRes = await fetch(`${STRAPI_BASE}/api/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
        body: uploadForm,
      });

      if (uploadRes.ok) {
        const uploaded = await uploadRes.json();
        fileId = Array.isArray(uploaded) ? (uploaded[0]?.id ?? null) : null;
      } else {
        console.warn(
          '[Quest Submissions] File upload failed, continuing without file',
        );
      }
    }

    // ── 2. Create QuestSubmission ──────────────────────────────────────────
    const now = new Date().toISOString();
    const subRes = await fetch(`${STRAPI_URL}/quest-submissions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          quest: questDocumentId,
          user: userDocumentId,
          submission_link,
          email,
          notes: notes || null,
          file: fileId,
          submission_status: 'on_review',
          publishedAt: now,
        },
      }),
    });

    if (!subRes.ok) {
      const errText = await subRes.text();
      console.error('[Quest Submissions] Strapi create failed:', errText);
      throw new Error('Failed to create submission');
    }

    const subData = await subRes.json();
    return NextResponse.json({ success: true, submission: subData.data });
  } catch (error) {
    console.error('[Quest Submissions] Create failed:', error);
    return NextResponse.json(
      { error: 'Failed to submit quest' },
      { status: 500 },
    );
  }
}
