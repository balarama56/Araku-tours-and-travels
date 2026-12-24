import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (["/Vizag", "/Araku", "/Lambasingi", "/Maredumilli", "/Vanjangi"].includes(url.pathname)) {
    url.pathname = url.pathname.toLowerCase();
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/Vizag", "/Araku", "/Lambasingi", "/Maredumilli", "/Vanjangi"] };
