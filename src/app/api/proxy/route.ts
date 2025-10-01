import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return new NextResponse('URL parameter is required', { status: 400 });
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        // It's good practice to forward some headers from the original request
        // but for a simple proxy, we might not need much.
        'User-Agent': request.headers.get('user-agent') || 'BypassIt-Proxy/1.0',
      },
    });

    const body = await response.text();
    const contentType = response.headers.get('content-type') || 'text/html';

    // We can inject a <base> tag to fix relative paths in the fetched HTML
    let finalBody = body;
    if (contentType.includes('text/html')) {
        const url = new URL(targetUrl);
        const base = `<base href="${url.origin}">`;
        if (finalBody.includes('<head>')) {
            finalBody = finalBody.replace('<head>', `<head>${base}`);
        } else {
            finalBody = base + finalBody;
        }
    }


    return new NextResponse(finalBody, {
      status: response.status,
      headers: {
        'Content-Type': contentType,
        // Allow this content to be iframed by our site
        'Content-Security-Policy': `frame-ancestors 'self'`,
      },
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse('Failed to fetch the requested URL.', {
      status: 500,
    });
  }
}
