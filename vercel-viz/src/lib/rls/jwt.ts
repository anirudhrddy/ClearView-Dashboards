import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "secret");
const alg = "HS256";

export interface EmbedTokenPayload {
  dashboardId: string;
  rowFilter?: { [key: string]: string };
  metrics?: string[];
}

export const signEmbed = async (payload: EmbedTokenPayload) => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg })
    .setExpirationTime("2h")
    .sign(secret);
};

export const verifyEmbed = async (token: string): Promise<EmbedTokenPayload> => {
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as EmbedTokenPayload;
};
