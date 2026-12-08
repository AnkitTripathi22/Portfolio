import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const getBackendBaseUrl = (): string => {
  const raw = (
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:8000'
  ).trim();

  const normalized = raw.replace(/\/+$/, '').replace(/\/api$/i, '');
  if (normalized.startsWith('http://') || normalized.startsWith('https://')) {
    return normalized;
  }
  return `https://${normalized}`;
};

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  try {
    const resolvedParams = await Promise.resolve(context.params);
    const segments = resolvedParams.path || [];

    // Reject empty or traversal path segments
    if (
      segments.length === 0 ||
      segments.some((seg) => !seg || seg === '.' || seg === '..' || seg.includes('\\'))
    ) {
      return NextResponse.json({ detail: 'Invalid API path' }, { status: 400 });
    }

    const backendBase = getBackendBaseUrl();
    const targetPath = segments.map(encodeURIComponent).join('/');
    const search = request.nextUrl.search || '';
    const targetUrl = `${backendBase}/api/${targetPath}${search}`;

    const headers = new Headers();
    const contentType = request.headers.get('content-type');
    const authorization = request.headers.get('authorization');
    const accept = request.headers.get('accept');

    if (contentType) headers.set('content-type', contentType);
    if (authorization) headers.set('authorization', authorization);
    headers.set('accept', accept || 'application/json');

    const method = request.method.toUpperCase();
    const hasBody = method !== 'GET' && method !== 'HEAD';
    const body = hasBody ? await request.text() : undefined;

    const upstreamResponse = await fetch(targetUrl, {
      method,
      headers,
      body: hasBody && body ? body : undefined,
      cache: 'no-store',
      // 60s timeout allows Render free-tier instances to wake from sleep
      signal: AbortSignal.timeout(60000),
    });

    if (upstreamResponse.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const responseText = await upstreamResponse.text();
    const upstreamType = upstreamResponse.headers.get('content-type') || '';

    if (upstreamResponse.status === 404 && !upstreamType.includes('application/json')) {
      return NextResponse.json(
        {
          detail:
            'Backend API URL returned 404 Not Found. Verify NEXT_PUBLIC_API_URL / BACKEND_API_URL in your frontend environment settings.',
        },
        { status: 502 }
      );
    }

    const responseHeaders = new Headers();
    if (upstreamType) {
      responseHeaders.set('content-type', upstreamType);
    }

    return new NextResponse(responseText, {
      status: upstreamResponse.status,
      headers: responseHeaders,
    });
  } catch (error: any) {
    console.error('API proxy error:', error?.message || error);

    if (error?.name === 'TimeoutError') {
      return NextResponse.json(
        { detail: 'Backend service timed out while waking up. Please retry.' },
        { status: 504 }
      );
    }

    return NextResponse.json(
      { detail: 'Unable to reach backend API service.' },
      { status: 502 }
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyRequest(request, context);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyRequest(request, context);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyRequest(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyRequest(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyRequest(request, context);
}
