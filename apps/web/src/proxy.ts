import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";

const shouldProtectRoute = createRouteMatcher(["/app(.*)", "/api/app(.*)"]);

const hasClerkConfig = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);

const proxyHandler = hasClerkConfig
  ? clerkMiddleware(async (auth: { protect: () => Promise<void> }, request: NextRequest) => {
      if (shouldProtectRoute(request)) {
        await auth.protect();
      }
    })
  : (_request: NextRequest) => NextResponse.next();

export default proxyHandler;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)"
  ]
};
