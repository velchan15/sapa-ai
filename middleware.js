import {NextResponse} from 'next/server';
export function middleware(req){
  const ok=req.cookies.get('sapa_auth')?.value;
  if(!process.env.SESSION_SECRET||ok!==process.env.SESSION_SECRET)return NextResponse.redirect(new URL('/login',req.url));
  return NextResponse.next();
}
export const config={matcher:['/dashboard/:path*']};
