export default defineEventHandler(async (event) => {
  const method = event.node.req.method;

  if (method === 'POST') {
    const body = await readBody(event);
    
    // In a real app, hash the password (e.g. using bcrypt)
    // For MVP, we're mocking this logic.
    try {
      const user = await prisma.user.create({
        data: {
          email: body.email,
          passwordHash: "mocked_hash_for_mvp"
        }
      });
      return { success: true, data: { id: user.id, email: user.email } };
    } catch (err: any) {
      if (err.code === 'P2002') {
        return handleApiError(new AppError(400, 'USER_EXISTS', 'Email already in use'));
      }
      return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to create user'));
    }
  }
  
  return handleApiError(new AppError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed'));
});