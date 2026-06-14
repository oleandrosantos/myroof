export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const propertyId = query.propertyId as string;

  if (!propertyId) {
    return handleApiError(new AppError(400, 'MISSING_PROPERTY_ID', 'Property ID is required'));
  }

  try {
    const installments = await prisma.constructorInstallment.findMany({
      where: { propertyId },
      orderBy: { dueDate: 'asc' }
    });
    
    // For MVP: Return originalValue as currentValue if no correction logic implemented
    const formattedInstallments = installments.map(inst => ({
      ...inst,
      currentValue: inst.originalValue 
    }));

    return { success: true, data: formattedInstallments };
  } catch (err: any) {
    return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to fetch installments'));
  }
});
