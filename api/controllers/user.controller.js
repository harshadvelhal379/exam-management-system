import bcrypt from "bcryptjs";
import { createError } from "../utils/error.js";
import { createSuccess } from "../utils/success.js";
import { User, Role } from "../models/index.js";

/**
 * GET ALL USERS (Admin use)
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["password"] },
      include: {
        model: Role,
        attributes: ["role"],
        through: { attributes: [] }
      }
    });

    return res.status(200).send(users);
  } catch (error) {
    console.error(error);
    return next(createError(500, "Internal Server Error"));
  }
};

/**
 * GET USER BY ID
 */
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
      include: {
        model: Role,
        attributes: ["role"],
        through: { attributes: [] }
      }
    });

    if (!user) {
      return next(createError(404, "User not found"));
    }

    return res.status(200).send(user);
  } catch (error) {
    console.error(error);
    return next(createError(500, "Internal Server Error"));
  }
};

/**
 * UPDATE LOGGED-IN USER PROFILE (Settings)
 * PUT /api/user/profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id; // from JWT (verifyToken middleware)

    const {
      username,
      password,
      dob,
      address,
      firstname,
      lastname
    } = req.body;

    const updateData = {};

    if (username) updateData.username = username;
    if (firstname) updateData.firstname = firstname;
    if (lastname) updateData.lastname = lastname;
    if (dob) updateData.dob = dob;
    if (address) updateData.address = address;

    // 🔐 password update (hashed)
    if (password && password.trim().length >= 6) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    // const updated = await User.update(updateData, {
    //   where: { id: userId }
    // });

    // if (!updated) {
    //   return next(createError(404, "User not found"));
    // }
    const [updated] = await User.update(updateData, {
      where: { id: userId }
    });

    if (updated === 0) {
      return next(createError(404, "User not found"));
    }


    return res
      .status(200)
      .json(createSuccess(200, "Profile updated successfully"));
  } catch (error) {
    console.error(error);
    return next(createError(500, "Internal Server Error"));
  }
};
