import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Offer } from "../models/index.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";




export class OffersController {
  public async getOffers(_req: Request, res: Response) {
    try {

      const offers = await Offer.findAll({
        where: { isUsed: false },
        order: [["id", "ASC"]],
      });
      res.status(200).json(offers);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }




  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body || {};
      
      if (!name || typeof name !== "string" || !name.trim() || name.trim().length > 255) {
        return res.status(400).json({ message: "nombre invalido" });
      }
      if (!Number.isInteger(discountPercentage) || discountPercentage < 1 || discountPercentage > 100) {
        return res.status(400).json({ message: "descuento invalido" });
      }

      const offer = await Offer.create({
        name: name.trim(),
        code: generateSixDigitCode(),
        discountPercentage,
        isUsed: false,
      });
      res.status(201).json(offer);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "ya existe " });
      }
      return res.status(500).json({ message: "internal server error" });
    }
  }
}
