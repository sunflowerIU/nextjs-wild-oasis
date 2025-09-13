import { NextResponse } from "next/server";
import { auth } from "@/_lib/auth";

// export async function middleware(request) {
//   //   console.log(request);
//   const session = await auth();

//   if (session?.user === null) {
//     return NextResponse.redirect(new URL("/about", request.url));
//   }

// }

export const middleware = auth;

export const config = {
  matcher: "/account",
};
