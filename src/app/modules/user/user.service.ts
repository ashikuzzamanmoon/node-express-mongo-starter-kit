import AppError from "../../errors/AppError";
import { TUser } from "./user.interface";
import { UserModel } from "./user.model";
import httpStatus from "http-status";

const createUserIntoDB = async (user: TUser) => {
    const result = await UserModel.create(user);  // build in static method
    return result;
};

const getAllUsersFromDB = async () => {
    const result = await UserModel.find();
    return result;
};

const getSingleUserFromDB = async (id: string) => {
    const result = await UserModel.findOne({ id });
    if (!result) {
        throw new AppError(httpStatus.NOT_FOUND, 'User not found');
    }
    return result;
}

export const UserServices = {
    createUserIntoDB,
    getAllUsersFromDB,
    getSingleUserFromDB
};