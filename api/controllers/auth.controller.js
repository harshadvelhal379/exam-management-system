import { User, Role } from "../models/index.js";
import bcrypt from "bcryptjs";
import { createSuccess } from "../utils/success.js";
import jwt from "jsonwebtoken";

/**
 * REGISTER USER
 */
export const register = async (req, res, next) => {
  try {
    // 1. Find USER role
    const role = await Role.findOne({ where: { role: "User" } });

    if (!role) {
      return res.status(400).json({ message: "User role not found" });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(req.body.password, salt);

    // 3. Create user
    const newUser = await User.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      username: req.body.username,
      email: req.body.email,
      password: hashPassword,
    });

    // 4. Assign role (many-to-many)
    await newUser.addRole(role);

    return next(createSuccess(200, "Registration Success"));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * REGISTER ADMIN
 */
export const registerAdmin = async (req, res, next) => {
  try {
    // 1. Get all roles
    const roles = await Role.findAll();

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(req.body.password, salt);

    // 3. Create admin user
    const newUser = await User.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      username: req.body.username,
      email: req.body.email,
      password: hashPassword,
      isAdmin: true,
    });

    // 4. Assign all roles
    await newUser.addRoles(roles);

    return next(createSuccess(200, "Admin Registered successfully!"));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * LOGIN
 */
export const login = async (req, res, next) => {
  try {
    // 1. Find user with roles
    const user = await User.findOne({
      where: { email: req.body.email },
      include: {
        model: Role,
        attributes: ["role"],
        through: { attributes: [] }, // hide join table
      },
    });

    if (!user) {
      return res.status(404).send("User not found");
    }

    // 2. Check password
    const isPasswordCorrect = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).send("Password is incorrect");
    }

    // 3. Extract roles
    const roles = user.Roles.map((r) => r.role);

    // 4. Create JWT
    const token = jwt.sign(
      {
        id: user.id,
        isAdmin: user.isAdmin,
        role: roles,
      },
      process.env.JWT_SECRET
    );

    // 5. Send response
      const { password, ...safeUser } = user.toJSON();
    res
      .cookie("access", token, { httpOnly: true })
      .status(200)
      .json({
        status: 200,
        message: "Login Success",
        data: safeUser,
      });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};
