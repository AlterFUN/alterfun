import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337/api';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || '';

const HEADERS = {
  Authorization: `Bearer ${STRAPI_TOKEN}`,
  'Content-Type': 'application/json',
};

/**
 * POST /api/creator-applications/create
 *
 * Accepts either JSON (no image) or FormData (with image upload).
 * - Maps frontend field names (currentName → name, shortBio → bio)
 * - Optionally uploads profile_picture to Strapi Media first
 * - Creates the creator-application entry with publishedAt
 */
export async function POST(req: Request) {
  try {
    let name = '';
    let username = '';
    let email = '';
    let youtube = '';
    let twitch = '';
    let twitter = '';
    let bio = '';
    let category = '';
    let profilePictureId: number | null = null;

    const contentType = req.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      // ── FormData path (includes image upload) ──────────────────────────
      const formData = await req.formData();
      name = (formData.get('currentName') as string) || '';
      username = (formData.get('username') as string) || '';
      email = (formData.get('email') as string) || '';
      youtube = (formData.get('youtube') as string) || '';
      twitch = (formData.get('twitch') as string) || '';
      twitter = (formData.get('twitter') as string) || '';
      bio = (formData.get('shortBio') as string) || '';
      category = (formData.get('category') as string) || '';

      const imageFile = formData.get('image') as File | null;
      if (imageFile && imageFile.size > 0) {
        const uploadForm = new FormData();
        uploadForm.append('files', imageFile);
        const uploadRes = await fetch(`${STRAPI_URL}/upload`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
          body: uploadForm,
        });
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          profilePictureId = uploadData?.[0]?.id ?? null;
        }
      }
    } else {
      // ── JSON path ───────────────────────────────────────────────────────
      const body = await req.json();
      // Support both field naming conventions
      name = body.currentName || body.name || '';
      username = body.username || '';
      email = body.email || '';
      youtube = body.youtube || '';
      twitch = body.twitch || '';
      twitter = body.twitter || '';
      bio = body.shortBio || body.bio || '';
      category = body.category || '';
    }

    if (!name || !username || !email || !bio || !category) {
      return NextResponse.json(
        { error: 'Nama, username, email, bio, dan kategori wajib diisi.' },
        { status: 400 },
      );
    }

    // ── Create creator-application in Strapi ──────────────────────────────
    const payload: Record<string, unknown> = {
      name,
      username,
      email,
      youtube,
      twitch,
      twitter,
      bio,
      category,
      publishedAt: new Date().toISOString(),
    };
    if (profilePictureId) {
      payload.profile_picture = profilePictureId;
    }

    const createRes = await fetch(`${STRAPI_URL}/creator-applications`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ data: payload }),
    });

    if (!createRes.ok) {
      const errBody = await createRes.json().catch(() => ({}));
      console.error('[CreatorApp] Strapi error:', errBody);

      // Friendly messages for known Strapi errors
      const strapiMsg = errBody?.error?.message || errBody?.message || '';
      if (
        createRes.status === 400 &&
        strapiMsg.toLowerCase().includes('unique')
      ) {
        return NextResponse.json(
          {
            error:
              'Email ini sudah pernah mendaftar sebagai creator. Silakan gunakan email lain.',
          },
          { status: 409 },
        );
      }

      return NextResponse.json(
        {
          error:
            'Terjadi kesalahan saat mengirim permohonan. Coba lagi dalam beberapa saat.',
        },
        { status: 500 },
      );
    }

    const result = await createRes.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error('[CreatorApp] Unexpected error:', error);
    return NextResponse.json(
      {
        error:
          'Terjadi kesalahan tidak terduga. Pastikan koneksi internet Anda stabil dan coba lagi.',
      },
      { status: 500 },
    );
  }
}
