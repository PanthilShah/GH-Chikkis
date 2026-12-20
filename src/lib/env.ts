const isProduction = process.env.NODE_ENV === "production";

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

function mongoDbName(): string {
  const explicit = clean(process.env.MONGODB_DB);
  if (explicit) return explicit;
  const uri = clean(process.env.MONGODB_URI) || "mongodb://127.0.0.1:27017";
  try {
    const withoutQuery = uri.split("?")[0];
    const afterHost = withoutQuery.split("/").slice(3).join("/");
    return afterHost || "ghchikkis";
  } catch {
    return "ghchikkis";
  }
}

const CANONICAL_PRODUCTION_URL = "https://www.ghchikkis.com";

export function resolveAppUrl(envVars: Record<string, string | undefined> = process.env): string {
  const prod = envVars.NODE_ENV === "production";
  const explicit = clean(envVars.APP_URL);
  if (explicit) {
    const withScheme = /^https?:\/\//.test(explicit) ? explicit : `https://${explicit}`;
    const normalised =
      prod && withScheme.startsWith("http://") && !withScheme.includes("localhost")
        ? withScheme.replace(/^http:/, "https:")
        : withScheme;
    return normalised.replace(/\/$/, "");
  }

  const vercelEnv = clean(envVars.VERCEL_ENV);
  const vercelProdUrl = clean(envVars.VERCEL_PROJECT_PRODUCTION_URL);
  const vercelUrl = clean(envVars.VERCEL_URL);

  if (vercelEnv === "production" || (!vercelEnv && prod)) {
    if (vercelProdUrl && !vercelProdUrl.endsWith(".vercel.app")) {
      const withScheme = /^https?:\/\//.test(vercelProdUrl)
        ? vercelProdUrl
        : `https://${vercelProdUrl}`;
      return withScheme.replace(/^http:/, "https:").replace(/\/$/, "");
    }
    return CANONICAL_PRODUCTION_URL;
  }

  const candidate = vercelProdUrl || vercelUrl;
  if (!candidate) return "http://localhost:3000";
  const withScheme = /^https?:\/\//.test(candidate)
    ? candidate
    : `https://${candidate}`;
  return withScheme.replace(/\/$/, "");
}

// Canonical origin, in priority order: explicit APP_URL, then non-*.vercel.app
// production domain, then canonical www.ghchikkis.com in production, then
// preview VERCEL_URL, then localhost in dev/test. Without ignoring *.vercel.app
// in production, Vercel's built-in VERCEL_PROJECT_PRODUCTION_URL points Google
// canonicals, sitemap.xml and robots.txt at gh-chikkis.vercel.app.
function appUrl(): string {
  return resolveAppUrl(process.env);
}

export const env = {
  isProduction,
  appUrl: appUrl(),
  mongodbUri: clean(process.env.MONGODB_URI) || "mongodb://127.0.0.1:27017",
  mongodbDb: mongoDbName(),
  ownerEmail: clean(process.env.OWNER_EMAIL).toLowerCase(),
  adminEmail: clean(process.env.ADMIN_EMAIL).toLowerCase(),
  adminPassword: clean(process.env.ADMIN_PASSWORD),
  devAuthEnabled: !isProduction && process.env.DEV_AUTH_ENABLED === "true",
  google: {
    clientId: clean(process.env.GOOGLE_CLIENT_ID),
    clientSecret: clean(process.env.GOOGLE_CLIENT_SECRET),
    placesApiKey: clean(process.env.GOOGLE_PLACES_API_KEY),
  },
  cloudinary: {
    cloudName: clean(process.env.CLOUDINARY_CLOUD_NAME),
    apiKey: clean(process.env.CLOUDINARY_API_KEY),
    apiSecret: clean(process.env.CLOUDINARY_API_SECRET),
  },
  whatsapp: {
    mode: clean(process.env.WHATSAPP_MODE).toLowerCase() === "live" ? "live" : "simulate",
    phoneNumberId: clean(process.env.WHATSAPP_PHONE_NUMBER_ID),
    accessToken: clean(process.env.WHATSAPP_ACCESS_TOKEN),
    appSecret: clean(process.env.WHATSAPP_APP_SECRET),
    verifyToken: clean(process.env.WHATSAPP_VERIFY_TOKEN),
    graphVersion: clean(process.env.WHATSAPP_GRAPH_VERSION) || "v23.0",
  },
  gmail: {
    mode: clean(process.env.GMAIL_MODE).toLowerCase() === "live" ? "live" : "simulate",
    clientId: clean(process.env.GMAIL_CLIENT_ID),
    clientSecret: clean(process.env.GMAIL_CLIENT_SECRET),
    refreshToken: clean(process.env.GMAIL_REFRESH_TOKEN),
    sender: clean(process.env.GMAIL_SENDER),
  },
  backup: {
    encryptionKey: clean(process.env.BACKUP_ENCRYPTION_KEY),
    provider: clean(process.env.BACKUP_PROVIDER) || "local",
    localDir: clean(process.env.BACKUP_LOCAL_DIR) || ".backups",
  },
  cronSecret: clean(process.env.CRON_SECRET),
  turnstile: {
    secretKey: clean(process.env.TURNSTILE_SECRET_KEY),
    siteKey: clean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  },
  gaId: clean(process.env.NEXT_PUBLIC_GA_ID),
} as const;

export const googleConfigured = Boolean(env.google.clientId && env.google.clientSecret);
export const cloudinaryConfigured = Boolean(
  env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret,
);
export const whatsappConfigured = Boolean(
  env.whatsapp.phoneNumberId && env.whatsapp.accessToken && env.whatsapp.appSecret,
);
export const gmailConfigured = Boolean(
  env.gmail.clientId &&
    env.gmail.clientSecret &&
    env.gmail.refreshToken &&
    env.gmail.sender,
);

export function requireProductionSecret(name: string, value: string): string {
  if (!value && isProduction) {
    throw new Error(`Missing required production environment variable: ${name}`);
  }
  return value;
}
