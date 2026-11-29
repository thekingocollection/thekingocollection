import { NextRequest, NextResponse } from 'next/server';
export function middleware(request: NextRequest) {
 const response = NextResponse.next();
 const code = request.nextUrl.searchParams.get('ref');
 if (code && /^[A-Z0-9]{5,16}$/i.test(code)) response.cookies.set('tkc_ref', code.toUpperCase(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 2592000 });
 return response;
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
