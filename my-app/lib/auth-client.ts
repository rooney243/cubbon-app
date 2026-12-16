import { createAuthClient } from "better-auth/react";

import { adminClient } from "better-auth/client/plugins"
export const authClient = createAuthClient({
baseURL: "https://cubbon-app.netlify.app",
fetchOptions: {
credentials: "include",

},
 plugins: [
        adminClient()  
    ]
});