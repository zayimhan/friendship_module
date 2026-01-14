import Friendship from "./friendship.model.js";

const sendRequest = async (fromUserId, toUserId) => {
  if (fromUserId === toUserId) {
    throw new Error("You cannot send a friend request to yourself");
  }

  const [existing] = await Friendship.findBetweenUsers(fromUserId, toUserId);

  if (existing.length > 0) {
    throw new Error("Friend request already exists");
  }

  await Friendship.create(fromUserId, toUserId);

  return { message: "Friend request sent" };
};

const acceptRequest = async (currentUserId, requesterId) => {
  const [rows] = await Friendship.findBetweenUsers(currentUserId, requesterId);

  if (rows.length === 0) {
    throw new Error("Friend request not found");
  }

  const request = rows[0];

  if (request.addressee_id !== currentUserId || request.status !== "pending") {
    throw new Error("Invalid friend request");
  }

  await Friendship.accept(requesterId, currentUserId);

  return { message: "Friend request accepted" };
};

const rejectRequest = async (currentUserId, requesterId) => {
  const [rows] = await Friendship.findBetweenUsers(currentUserId, requesterId);

  if (rows.length === 0) {
    throw new Error("Friend request not found");
  }

  const request = rows[0];

  if (request.addressee_id !== currentUserId || request.status !== "pending") {
    throw new Error("Invalid friend request");
  }

  await Friendship.reject(requesterId, currentUserId);

  return { message: "Friend request rejected" };
};

const getFriends = async (userId) => {
  const [rows] = await Friendship.getFriendsOfUser(userId);
  return rows.map((r) => r.friend_id);
};

const getPendingRequests = async (userId) => {
  const [rows] = await Friendship.getPendingRequestsForUser(userId);
  return rows;
};

export default {
  sendRequest,
  acceptRequest,
  getFriends,
  getPendingRequests,
  rejectRequest,
};
