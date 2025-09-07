import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class LicoreriaController {
    async getAllLicorerias(req: Request, res: Response) {
        try {
            const licorerias = await prisma.licoreria.findMany();
            res.json(licorerias);
        } catch (error) {
            res.status(500).json({ error: 'Error fetching licorerias' });
        }
    }

    async getLicoreriaById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const licoreria = await prisma.licoreria.findUnique({
                where: { id: Number(id) },
            });
            if (licoreria) {
                res.json(licoreria);
            } else {
                res.status(404).json({ error: 'Licoreria not found' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Error fetching licoreria' });
        }
    }

    async createLicoreria(req: Request, res: Response) {
        const { name, address } = req.body;
        try {
            const newLicoreria = await prisma.licoreria.create({
                data: {
                    name,
                    address,
                },
            });
            res.status(201).json(newLicoreria);
        } catch (error) {
            res.status(500).json({ error: 'Error creating licoreria' });
        }
    }

    async updateLicoreria(req: Request, res: Response) {
        const { id } = req.params;
        const { name, address } = req.body;
        try {
            const updatedLicoreria = await prisma.licoreria.update({
                where: { id: Number(id) },
                data: {
                    name,
                    address,
                },
            });
            res.json(updatedLicoreria);
        } catch (error) {
            res.status(500).json({ error: 'Error updating licoreria' });
        }
    }
}