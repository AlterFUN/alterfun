/**
 * Server-side Strapi fetch service layer.
 *
 * All functions in this file are designed to be called from
 * Next.js Server Components (page.tsx, layout.tsx) or Route Handlers.
 * They use the native `fetch` API with the Strapi API token kept
 * securely on the server — never exposed to the client.
 */

import type {
  StrapiResponse,
  StrapiSingleResponse,
  Creator,
  Character,
  Quest,
  Merchandise,
  Chapter,
  Category,
  Video,
  Mission,
  Bookmark,
  CoinBalance,
  OrderItem,
  RegisteredUser,
  QuestSubmission,
} from '@/types/strapi';

// ─── Config ──────────────────────────────────────────────────────────────────

const STRAPI_BASE_URL = (
  process.env.STRAPI_URL ||
  `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}/api`
).replace(/\/$/, '');

const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || '';

// Base URL for media (without /api).
// Use NEXT_PUBLIC_STRAPI_URL if available so client and server components use the exact same URL
export const STRAPI_MEDIA_URL = (
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  'http://localhost:1337/api'
).replace(/\/api\/?$/, '');

// ─── Generic fetcher ─────────────────────────────────────────────────────────

interface FetchOptions {
  populate?: string | string[] | Record<string, unknown>;
  filters?: Record<string, unknown>;
  sort?: string | string[];
  pagination?: { page?: number; pageSize?: number };
  fields?: string[];
}

function buildQueryString(options: FetchOptions = {}): string {
  const params = new URLSearchParams();

  // Populate
  if (options.populate) {
    if (typeof options.populate === 'string') {
      params.append('populate', options.populate);
    } else if (Array.isArray(options.populate)) {
      options.populate.forEach((p) => params.append('populate', p));
    } else {
      // Populate object — always use object-key notation so that
      // shallow (populate[avatar]=true) and deep
      // (populate[chapters][populate][quests]=true) are consistent.
      // Mixing array-index and object-key styles causes Strapi 400.
      const flattenPopulate = (
        obj: Record<string, unknown>,
        prefix = 'populate',
      ) => {
        Object.entries(obj).forEach(([key, value]) => {
          if (value === true || value === '*') {
            params.append(`${prefix}[${key}]`, String(value));
          } else if (typeof value === 'object' && value !== null) {
            flattenPopulate(
              value as Record<string, unknown>,
              `${prefix}[${key}]`,
            );
          }
        });
      };
      flattenPopulate(options.populate as Record<string, unknown>);
    }
  }

  // Filters
  if (options.filters) {
    const flattenFilters = (
      obj: Record<string, unknown>,
      prefix = 'filters',
    ) => {
      Object.entries(obj).forEach(([key, value]) => {
        if (
          typeof value === 'object' &&
          value !== null &&
          !Array.isArray(value)
        ) {
          flattenFilters(value as Record<string, unknown>, `${prefix}[${key}]`);
        } else {
          params.append(`${prefix}[${key}]`, String(value));
        }
      });
    };
    flattenFilters(options.filters);
  }

  // Sort
  if (options.sort) {
    const sortArray = Array.isArray(options.sort)
      ? options.sort
      : [options.sort];
    sortArray.forEach((s, i) => params.append(`sort[${i}]`, s));
  }

  // Pagination
  if (options.pagination) {
    if (options.pagination.page)
      params.append('pagination[page]', String(options.pagination.page));
    if (options.pagination.pageSize)
      params.append(
        'pagination[pageSize]',
        String(options.pagination.pageSize),
      );
  }

  // Fields
  if (options.fields) {
    options.fields.forEach((f, i) => params.append(`fields[${i}]`, f));
  }

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

async function strapiFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
  revalidate = 60,
): Promise<T> {
  const url = `${STRAPI_BASE_URL}/${endpoint}${buildQueryString(options)}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate },
  });

  if (!res.ok) {
    console.error(`[Strapi] ${res.status} ${res.statusText} — ${url}`);
    throw new Error(`Strapi fetch failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ─── Safe fetcher (returns fallback on error instead of throwing) ────────────

async function strapiFetchSafe<T>(
  endpoint: string,
  options: FetchOptions = {},
  fallback: T,
  revalidate = 60,
): Promise<T> {
  try {
    return await strapiFetch<T>(endpoint, options, revalidate);
  } catch (error) {
    console.error(`[Strapi] Failed to fetch ${endpoint}:`, error);
    return fallback;
  }
}

// ─── Creators ────────────────────────────────────────────────────────────────

export async function getCreators(
  options?: FetchOptions,
): Promise<StrapiResponse<Creator[]>> {
  return strapiFetchSafe<StrapiResponse<Creator[]>>(
    'creators',
    { populate: '*', ...options },
    { data: [], meta: {} },
  );
}

export async function getCreatorById(
  documentId: string,
): Promise<StrapiSingleResponse<Creator | null>> {
  return strapiFetchSafe<StrapiSingleResponse<Creator | null>>(
    `creators/${documentId}`,
    {
      populate: {
        avatar: true,
        category: true,
        merchandises: true,
        characters: {
          populate: {
            avatar: true,
            full_image: true,
          },
        },
        chapters: {
          populate: {
            quests: {
              populate : {
                  thumbnail: true,
                creator: {
                  populate: '*',
                },
              }
            },
            merchandises: {
              populate: '*',
            },
          },
        },
        videos: true,
      },
    },
    { data: null, meta: {} },
  );
}

// ─── Characters ─────────────────────────────────────────────────────────────

export async function getCharactersByCreator(
  creatorDocumentId: string,
): Promise<StrapiResponse<Character[]>> {
  return strapiFetchSafe<StrapiResponse<Character[]>>(
    'characters',
    {
      populate: '*',
      filters: {
        creator: { documentId: { $eq: creatorDocumentId } },
      },
      // sort: ['is_default:desc', 'sort_order:asc'],
    },
    { data: [], meta: {} },
  );
}

/**
 * Returns the creator's characters sorted so the default character is first.
 * Falls back to the creator's legacy avatar if no characters exist.
 */
export function getSortedCharacters(creator: Creator): Character[] {
  if (!creator.characters || creator.characters.length === 0) return [];

  return [...creator.characters].sort((a, b) => {
    // Default character always first
    if (a.is_default && !b.is_default) return -1;
    if (!a.is_default && b.is_default) return 1;
    // Then by sort_order
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
}

// ─── Quests ──────────────────────────────────────────────────────────────────

export async function getQuests(
  options?: FetchOptions,
): Promise<StrapiResponse<Quest[]>> {
  return strapiFetchSafe<StrapiResponse<Quest[]>>(
    'quests',
    {
      populate: {
        thumbnail: true,
        chapter: true,
        creator: {
          populate: '*',
        },
      },
      ...options,
    },
    { data: [], meta: {} },
  );
}

export async function getQuestsByCreator(
  creatorDocumentId: string,
): Promise<StrapiResponse<Quest[]>> {
  return strapiFetchSafe<StrapiResponse<Quest[]>>(
    'quests',
    {
      populate: {
        thumbnail: true,
        chapter: true,
        creator: {
          populate: '*',
        },
      },
      filters: {
        creator: { documentId: { $eq: creatorDocumentId } },
      },
    },
    { data: [], meta: {} },
  );
}

export async function getQuestById(
  documentId: string,
): Promise<StrapiSingleResponse<Quest | null>> {
  return strapiFetchSafe<StrapiSingleResponse<Quest | null>>(
    `quests/${documentId}`,
    {
      populate: {
        thumbnail: true,
        background: true,
        chapter: true,
        creator: {
          populate: {
            avatar: true,
          },
        },
      },
    },
    { data: null, meta: {} },
  );
}

// ─── Merchandise ─────────────────────────────────────────────────────────────

export async function getMerchandise(
  options?: FetchOptions,
): Promise<StrapiResponse<Merchandise[]>> {
  return strapiFetchSafe<StrapiResponse<Merchandise[]>>(
    'merchandises',
    {
      populate: {
        images: true,
        chapter: true,
        creator: {
          populate: {
            avatar: true,
          },
        },
        category: true,
      },
      ...options,
    },
    { data: [], meta: {} },
  );
}

export async function getMerchandiseByCreator(
  creatorDocumentId: string,
): Promise<StrapiResponse<Merchandise[]>> {
  return strapiFetchSafe<StrapiResponse<Merchandise[]>>(
    'merchandises',
    {
      populate: {
        images: true,
        chapter: true,
        creator: {
          populate: {
            avatar: true,
          },
        },
        category: true,
      },
      filters: {
        creator: { documentId: { $eq: creatorDocumentId } },
      },
    },
    { data: [], meta: {} },
  );
}

export async function getMerchandiseById(
  documentId: string,
): Promise<StrapiSingleResponse<Merchandise | null>> {
  return strapiFetchSafe<StrapiSingleResponse<Merchandise | null>>(
    `merchandises/${documentId}`,
    {
      populate: {
        images: true,
        chapter: true,
        creator: {
          populate: {
            avatar: true,
          },
        },
        category: true,
      },
    },
    { data: null, meta: {} },
  );
}

// ─── Chapters ────────────────────────────────────────────────────────────────

export async function getChapters(
  options?: FetchOptions,
): Promise<StrapiResponse<Chapter[]>> {
  return strapiFetchSafe<StrapiResponse<Chapter[]>>(
    'chapters',
    { populate: '*', ...options },
    { data: [], meta: {} },
  );
}

export async function getChaptersByCreator(
  creatorDocumentId: string,
): Promise<StrapiResponse<Chapter[]>> {
  return strapiFetchSafe<StrapiResponse<Chapter[]>>(
    'chapters',
    {
      populate: '*',
      filters: {
        creator: { documentId: { $eq: creatorDocumentId } },
      },
    },
    { data: [], meta: {} },
  );
}

// ─── Categories ──────────────────────────────────────────────────────────────

export async function getCategories(): Promise<StrapiResponse<Category[]>> {
  return strapiFetchSafe<StrapiResponse<Category[]>>(
    'categories',
    { populate: '*' },
    { data: [], meta: {} },
  );
}

// ─── Videos ──────────────────────────────────────────────────────────────────

export async function getVideos(
  options?: FetchOptions,
): Promise<StrapiResponse<Video[]>> {
  return strapiFetchSafe<StrapiResponse<Video[]>>(
    'videos',
    { populate: '*', ...options },
    { data: [], meta: {} },
  );
}

export async function getVideosByCreator(
  creatorDocumentId: string,
): Promise<StrapiResponse<Video[]>> {
  return strapiFetchSafe<StrapiResponse<Video[]>>(
    'videos',
    {
      populate: '*',
      filters: {
        creator: { documentId: { $eq: creatorDocumentId } },
      },
    },
    { data: [], meta: {} },
  );
}

// ─── Missions ────────────────────────────────────────────────────────────────

export async function getMissions(
  options?: FetchOptions,
): Promise<StrapiResponse<Mission[]>> {
  return strapiFetchSafe<StrapiResponse<Mission[]>>(
    'missions',
    { populate: '*', ...options },
    { data: [], meta: {} },
  );
}

// ─── Bookmarks ───────────────────────────────────────────────────────────────

export async function getBookmarksByUser(
  userDocumentId: string,
): Promise<StrapiResponse<Bookmark[]>> {
  return strapiFetchSafe<StrapiResponse<Bookmark[]>>(
    'bookmarks',
    {
      populate: {
        quest: {
          populate: {
            thumbnail: true,
            chapter: true,
            creator: {
              populate: {
                avatar: true,
              },
            },
          },
        },
        user: true,
      },
      filters: {
        user: { documentId: { $eq: userDocumentId } },
        quest: { documentId: { $notNull: true } },
      },
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

export async function getMerchandiseWishlistByUser(
  userDocumentId: string,
): Promise<StrapiResponse<Bookmark[]>> {
  return strapiFetchSafe<StrapiResponse<Bookmark[]>>(
    'bookmarks',
    {
      populate: {
        merchandise: {
          populate: {
            images: true,
            creator: {
              populate: {
                avatar: true,
              },
            },
            chapter: true,
          },
        },
        user: true,
      },
      filters: {
        user: { documentId: { $eq: userDocumentId } },
        merchandise: { documentId: { $notNull: true } },
      },
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

// ─── Coin Balances ───────────────────────────────────────────────────────────

export async function getCoinBalancesByUser(
  userDocumentId: string,
): Promise<StrapiResponse<CoinBalance[]>> {
  return strapiFetchSafe<StrapiResponse<CoinBalance[]>>(
    'coin-balances',
    {
      populate: '*',
      filters: {
        user: { documentId: { $eq: userDocumentId } },
      },
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

// ─── Order Items ─────────────────────────────────────────────────────────────

export async function getOrderItemsByUser(
  userDocumentId: string,
  options?: FetchOptions,
): Promise<StrapiResponse<OrderItem[]>> {
  return strapiFetchSafe<StrapiResponse<OrderItem[]>>(
    'order-items',
    {
      populate: {
        merchandise: {
          populate: {
            images: true,
            creator: {
              populate: {
                avatar: true,
              },
            },
            chapter: true,
          },
        },
        user: true,
      },
      filters: {
        user: { documentId: { $eq: userDocumentId } },
      },
      ...options,
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

// ─── Registered Users ────────────────────────────────────────────────────────

export async function getRegisteredUserByEmail(
  email: string,
): Promise<StrapiResponse<RegisteredUser[]>> {
  return strapiFetchSafe<StrapiResponse<RegisteredUser[]>>(
    'registered-users',
    {
      filters: {
        email: { $eq: email },
      },
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

// ─── Quest Submissions ───────────────────────────────────────────────────────

export async function getQuestSubmissionsByUser(
  userDocumentId: string,
  options?: FetchOptions,
): Promise<StrapiResponse<QuestSubmission[]>> {
  return strapiFetchSafe<StrapiResponse<QuestSubmission[]>>(
    'quest-submissions',
    {
      populate: {
        quest: {
          populate: {
            thumbnail: true,
            chapter: true,
            creator: {
              populate: {
                avatar: true,
              },
            },
          },
        },
        user: true,
      },
      filters: {
        user: { documentId: { $eq: userDocumentId } },
      },
      ...options,
    },
    { data: [], meta: {} },
    0, // no-cache: user-specific data must always be fresh
  );
}

export async function getQuestSubmissionCountByQuest(
  questDocumentId: string,
): Promise<number> {
  const res = await strapiFetchSafe<StrapiResponse<QuestSubmission[]>>(
    'quest-submissions',
    {
      filters: {
        quest: { documentId: { $eq: questDocumentId } },
      },
      pagination: {
        page: 1,
        pageSize: 1,
      },
    },
    { data: [], meta: {} },
    0,
  );

  return res.meta?.pagination?.total ?? res.data?.length ?? 0;
}

// ─── Media URL helper ────────────────────────────────────────────────────────

/**
 * Resolves a Strapi media URL to an absolute URL.
 * Handles both local uploads (/uploads/...) and external provider URLs.
 */
export function getStrapiMediaUrl(
  media: { url: string } | null | undefined,
): string {
  if (!media?.url) return '/images/placeholder.png';
  if (media.url.startsWith('http')) return media.url;

  return `${STRAPI_MEDIA_URL}${media.url}`;
}
