export default defineEventHandler(async (event) => {
  const method = event.node.req.method;

  if (method === 'POST') {
    const body = await readBody(event);
    
    try {
      const user = await prisma.user.findUnique({
        where: { email: body.email }
      });

      if (!user || user.passwordHash !== "mocked_hash_for_mvp") {
         return handleApiError(new AppError(401, 'UNAUTHORIZED', 'Invalid credentials'));
      }

      // MVP mock: In a real app, issue a JWT or session cookie here.
      // We'll return the user ID to be stored in the frontend Pinia store for this MVP.
      return { success: true, data: { id: user.id, email: user.email, token: "mocked-jwt-token" } };

    } catch (err: any) {
      return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to authenticate user'));
    }
  }
  
  return handleApiError(new AppError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed'));
});