// Fetch INCC from BCB SGS API
// Series 192 (INCC-DI)
export default defineTask({
  async run() {
    console.log('Fetching INCC rates from BCB...');
    
    try {
      // Mocking API fetch for now as per research.md rationale
      // In production, use $fetch('https://api.bcb.gov.br/dados/serie/bcdata.sgs.192/dados?formato=json')
      const mockData = [
        { data: '01/05/2026', valor: '0.55' },
        { data: '01/06/2026', valor: '0.48' }
      ];

      for (const item of mockData) {
        const [day, month, year] = item.data.split('/');
        const referenceMonth = new Date(`${year}-${month}-01`);
        
        await prisma.inccRate.upsert({
          where: { referenceMonth },
          update: { ratePercentage: parseFloat(item.valor) },
          create: { referenceMonth, ratePercentage: parseFloat(item.valor) }
        });
      }
      
      return { result: 'success' };
    } catch (err) {
      console.error('Failed to fetch INCC', err);
      return { result: 'error' };
    }
  }
})