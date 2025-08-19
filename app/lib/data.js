import { User } from "./models";
import { connectToDB } from "./utils";

const FetchUsers = async () => {
  try {
    await connectToDB();
    const users = await User.find();
    return users;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch users");
  }
};

export default FetchUsers;
