import friendshipService from "./friendship.service.js";

const sendRequest = async (req, res) => {
  try {
    const fromUserId = req.user.id;
    const { userId } = req.body;

    const result = await friendshipService.sendRequest(fromUserId, userId);

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const acceptRequest = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const { requesterId } = req.body;

    const result = await friendshipService.acceptRequest(
      currentUserId,
      requesterId
    );

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const rejectRequest = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const { requesterId } = req.body;

    const result = await friendshipService.rejectRequest(
      currentUserId,
      requesterId
    );

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getFriends = async (req, res) => {
  try {
    const userId = req.user.id;
    const friends = await friendshipService.getFriends(userId);

    res.json({ friends });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getPendingRequests = async (req, res) => {
  try {
    const userId = req.user.id;
    const requests = await friendshipService.getPendingRequests(userId);

    res.json({ requests });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export default {
  sendRequest,
  acceptRequest,
  getFriends,
  getPendingRequests,
  rejectRequest,
};
