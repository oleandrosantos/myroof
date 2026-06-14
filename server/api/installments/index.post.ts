export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  try {
    const installment = await prisma.constructorInstallment.create({
      data: {
        propertyId: body.propertyId,
        originalValue: body.originalValue,
        dueDate: new Date(body.dueDate),
        status: body.status,
        correctionIndex: body.correctionIndex
      }
    });
    return { success: true, data: installment };
  } catch (err: any) {
    return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to create installment'));
  }
});
