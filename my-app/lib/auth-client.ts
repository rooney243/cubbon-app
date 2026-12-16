import { createAuthClient } from "better-auth/react";

import { adminClient } from "better-auth/client/plugins"
export const authClient = createAuthClient({
baseURL: process.env.NEXT_PUBLIC_API_URL || "https://onrender.com",
fetchOptions: {
credentials: "include",

},
 plugins: [
        adminClient()  
    ]
});