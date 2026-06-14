export default defineEventHandler(async (event) => {
  const method = event.node.req.method;

  if (method === 'POST') {
    const body = await readBody(event);
    
    // In a real app, get userId from session
    // For MVP, we'll assume it's passed or available from a fixed context
    const userId = body.userId; 

    try {
      // Logic for financial validation: downPayment + fgts + subsidy + financing <= total
      // Since financing is US2, we validate current sum.
      const currentSum = addDecimals(
        body.downPayment || 0,
        body.fgtsValue || 0,
        body.subsidyValue || 0
      );
      
      if (currentSum.greaterThan(toDecimal(body.totalValue))) {
        return handleApiError(new AppError(400, 'INVALID_VALUATION', 'Sum of funding exceeds property value'));
      }

      const property = await prisma.property.create({
        data: {
          userId,
          name: body.name,
          address: body.address,
          totalValue: body.totalValue,
          downPayment: body.downPayment,
          fgtsValue: body.fgtsValue,
          subsidyValue: body.subsidyValue
        }
      });
      return { success: true, data: property };
    } catch (err: any) {
      return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to create property'));
    }
  }
  
  return handleApiError(new AppError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed'));
});