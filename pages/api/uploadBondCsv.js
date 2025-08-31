import { PrismaClient } from '@prisma/client';
import csvParser from 'csv-parser';
import fs from 'fs';

const prisma = new PrismaClient();

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const results = [];
  const filePath = './uploads/bonds.csv'; // Adjust the path as needed

  fs.createReadStream(filePath)
    .pipe(csvParser())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        for (const bond of results) {
          await prisma.bond.create({
            data: {
              isin: bond.isin,
              name: bond.name,
              couponRate: parseFloat(bond.couponRate),
              maturityDate: new Date(bond.maturityDate),
            },
          });
        }
        res.status(200).json({ message: 'Bonds uploaded successfully' });
      } catch (error) {
        res.status(500).json({ error: 'Failed to upload bonds' });
      }
    });
}
