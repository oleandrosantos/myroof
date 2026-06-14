export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const userId = query.userId as string;

  try {
    const property = await prisma.property.findUnique({
      where: { userId },
      include: { 
        financing: true,
        installments: { orderBy: { dueDate: 'asc' } }
      }
    });

    if (!property) return handleApiError(new AppError(404, 'NOT_FOUND', 'Property not found'));

    // Aggregation Logic
    const paidInstallments = property.installments.filter(i => i.status === 'PAID');
    const pendingInstallments = property.installments.filter(i => i.status === 'PENDING');
    
    const totalPaidConstructor = paidInstallments.reduce((acc, i) => acc.plus(new Decimal(i.originalValue.toString())), new Decimal(0));
    const totalInvested = totalPaidConstructor.plus(new Decimal(property.downPayment.toString()))
                                             .plus(new Decimal(property.fgtsValue?.toString() || 0))
                                             .plus(new Decimal(property.subsidyValue?.toString() || 0));
                                             
    const outstandingBalance = new Decimal(property.totalValue.toString()).minus(totalInvested);
    const percentagePaid = totalInvested.dividedBy(new Decimal(property.totalValue.toString())).times(100);

    return {
      success: true,
      data: {
        propertyValue: property.totalValue,
        totalInvested: totalInvested,
        outstandingBalance: outstandingBalance,
        percentagePaid: percentagePaid.toDecimalPlaces(2),
        nextInstallments: pendingInstallments.slice(0, 5).map(i => ({
          id: i.id,
          type: 'CONSTRUCTOR',
          dueDate: i.dueDate,
          value: i.originalValue // simplified for MVP dashboard card
        }))
      }
    };

  } catch (err) {
    return handleApiError(new AppError(500, 'DB_ERROR', 'Failed to fetch metrics'));
  }
});