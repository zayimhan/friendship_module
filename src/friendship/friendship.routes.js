import express from "express";
import controller from "./friendship.controller.js";

const createFriendshipRouter = (authMiddleware) => {
  const router = express.Router();

  router.post("/request", authMiddleware, controller.sendRequest);
  router.post("/accept", authMiddleware, controller.acceptRequest);
  router.post("/reject", authMiddleware, controller.rejectRequest);
  router.get("/requests", authMiddleware, controller.getPendingRequests);
  router.get("/", authMiddleware, controller.getFriends);

  return router;
};

export default createFriendshipRouter;
