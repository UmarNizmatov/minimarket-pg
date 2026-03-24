import bcrypt from "bcrypt";
const hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};
const passwordCompare = async function (hashed_password, password) {
  return await bcrypt.compare(hashed_password, password);
};
export { hashPassword, passwordCompare };
