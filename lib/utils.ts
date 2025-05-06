import bcrypt from "bcryptjs";

export function hashData(data: string) {
  const salt = bcrypt.genSaltSync();
  return bcrypt.hashSync(data, salt);
}

export function compareData(raw: string, hash: string) {
  return bcrypt.compareSync(raw, hash);
}
