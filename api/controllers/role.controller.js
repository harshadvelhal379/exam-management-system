import { Role } from "../models/index.js";

/**
 * CREATE ROLE
 */
export const createRole = async (req, res, next) => {
  try {
    if (req.body.role && req.body.role !== "") {
      await Role.create({
        role: req.body.role,
      });

      return res.send("Role Created!!!");
    } else {
      return res.status(400).send("Bad request");
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

/**
 * UPDATE ROLE
 */
export const updateRole = async (req, res, next) => {
  try {
    const role = await Role.findByPk(req.params.id);

    if (role) {
      await role.update(req.body);
      return res.status(200).send("Role updated!");
    } else {
      return res.status(404).send("Role not found");
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

/**
 * GET ALL ROLES
 */
export const getAllRoles = async (req, res, next) => {
  try {
    const roles = await Role.findAll();
    return res.status(200).send(roles);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

/**
 * DELETE ROLE
 */
export const deleteRole = async (req, res, next) => {
  try {
    const role = await Role.findByPk(req.params.id);

    if (role) {
      await role.destroy();
      return res.status(200).send("Role Deleted");
    } else {
      return res.status(404).send("Role not found");
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};
