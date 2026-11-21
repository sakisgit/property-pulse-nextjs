import { withAuth } from "next-auth/middleware";

export function proxy(request) {
    return withAuth(request);
}

export const config = {
    matcher: ['/properties/add', '/profile', '/properties/saved', '/messages']
};
