
import { randomBytes, createHash } from "crypto";
import { prisma } from "@/lib/prisma";
import { compare } from "bcrypt";

export async function POST(request) {
    try {
        const body = await request.json();
        const { username, password } = body;

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !password
        ) {
            return Response.json(
                { message: "Username and password are required" },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: {
                username: username.trim()
            }
        });

        if (!existingUser) {
            return Response.json(
                { message: "Invalid username or password" },
                { status: 401 }
            );
        }

        const passwordIsValid = await compare(
            password,
            existingUser.password
        );

        if (!passwordIsValid) {
            return Response.json(
                { message: "Invalid username or password" },
                { status: 401 }
            );
        }

        // Generate secure session token
        const rawToken = randomBytes(32).toString("hex");

        const tokenHash = createHash("sha256")
            .update(rawToken)
            .digest("hex");

        // Create database session
        const expiresAt = new Date(
            Date.now() + 60 * 60 * 1000
        );

        await prisma.session.create({
            data: {
                userId: existingUser.id,
                tokenHash,
                expiresAt
            }
        });

        // Configure cookie
        const cookieOptions = [
            `session_id=${rawToken}`,
            "HttpOnly",
            "SameSite=Lax",
            "Path=/",
            "Max-Age=3600"
        ];

        // Enable Secure only when using HTTPS
        const forwardedProto = request.headers
            .get("x-forwarded-proto")
            ?.split(",")[0]
            .trim();

        const isHttps =
            forwardedProto === "https" ||
            new URL(request.url).protocol === "https:";

        if (isHttps) {
            cookieOptions.push("Secure");
        }

        return Response.json(
            {
                message: "Login successful"
            },
            {
                status: 200,
                headers: {
                    "Set-Cookie": cookieOptions.join("; ")
                }
            }
        );

    } catch (error) {
        console.error("Login API error:", error.message);

        return Response.json(
            {
                message: "Login failed. Please try again."
            },
            { status: 500 }
        );
    }
}
