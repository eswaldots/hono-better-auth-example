import { createAuthClient } from "better-auth/react"
import { adminClient, apiKeyClient, multiSessionClient, organizationClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL!,
  plugins: [
    adminClient(),
    apiKeyClient(),
    multiSessionClient(),
    organizationClient(),
  ]
})


type ErrorTypes = Partial<
  Record<
    keyof typeof authClient.$ERROR_CODES,
    {
      en: string;
    }
  >
>;

const errorCodes = {
  USER_ALREADY_EXISTS: {
    en: "User already registered",
  },
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: {
    en: "User already created, use another email",
  },
  INVALID_PASSWORD: {
    en: "Invalid password"
  },
  INVALID_EMAIL_OR_PASSWORD: {
    en: "Invalid email or password"
  },
  ORGANIZATION_ALREADY_EXISTS: {
    en: "Organization already exists"
  }
} satisfies ErrorTypes;

export const getErrorMessage = (code: string | undefined, lang: "en") => {
  if (!code) return "";
  if (code in errorCodes) {
    return errorCodes[code as keyof typeof errorCodes][lang];
  }
  return "";
};
