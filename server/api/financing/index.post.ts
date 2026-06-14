export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  try {
    const property = await prisma.property.findUnique({
        where: { id: body.propertyId }
    });

    if (!property) {
        return handleApiError(new AppError(404, 'PROPERTY_NOT_FOUND', 'Property not found'));
    }

    const totalFunding = addDecimals(
        property.downPayment,
        property.fgtsValue || 0,
        property.subsidyValue || 0,
        body.financedAmount
    );

    if (totalFunding.greaterThan(toDecimal(property.totalValue))) {
        return handleApiError(new AppError(400, 'INVALID_VALUATION', 'Total funding (including financing) exceeds property value'));
    }

    const financing = await prisma.financingContract.upsert({
      where: { propertyId: body.propertyId },
      update: {
        bankName: body.bankName,
        amortizationSystem: body.amortizationSystem,
        termInMonths: body.termInMonths,
        interestRateAnnual: body.interestRateAnnual,
        financedAmount: body.financedAmount
      },
      create: {
        propertyId: body.propertyId,
        bankName: body.bankName,
        amortizationSystem: body.amortizationSystem,
        termInMonths: body.termInMonths,
        interestRateAnnual: body.interestRateAnnual,
        financedAmount: body.financedAmount
      }
    });
    return { success: true, data: financing };
  } catch (err: any) {
    return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to save financing contract'));
  }
});
