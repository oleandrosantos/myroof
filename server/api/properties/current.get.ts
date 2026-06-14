export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const userId = query.userId as string; // MVP: passing via query for simulation

  try {
    const property = await prisma.property.findUnique({
      where: { userId }
    });
    
    if (!property) {
      return { success: true, data: null };
    }
    
    return { success: true, data: property };
  } catch (err: any) {
    return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to fetch property'));
  }
});