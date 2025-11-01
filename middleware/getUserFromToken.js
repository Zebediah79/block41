import { getUserById } from "#db/queries/users";
import { verifyToken } from "#utility/jwt";

export default async function getUserFromToken(req, res, next) {
  const authroization = req.get("authorization");
}
