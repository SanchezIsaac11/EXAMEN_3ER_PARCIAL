import { Router } from "express";
import { OffersController } from "../controllers/offers.controller.ts";

export class OfferRoutes {
  static get router(): Router {
    const router = Router();
    const offersController = new OffersController();

    

    router.get("/", offersController.getOffers);
    router.post("/", offersController.createOffer);

    return router;
  }
}
