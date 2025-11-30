const { prisma } = require('../prisma/prisma-client');

const home_page = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).render('home', { users });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
}

const add_user_page = async (req, res) => {
  res.status(200).render('add-user');
}

const edit_user_page = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await prisma.user.findUnique({ where: { id } });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).render('edit-user', { user });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user for editing", error });
  }
};

const add_user = async (req, res) => {
  const data = req.body;

  if (!data.name || !data.email || !data.phone || !data.address) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await prisma.user.create({ data });
    res.status(201).redirect('/');
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
};

const edit_user = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    await prisma.user.update({ where: { id }, data });
    res.status(200).redirect('/');
  } catch (error) {
    if (err.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(500).json({ message: "Error updating user", error });
  }
};

const remove_user = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.user.delete({ where: { id } });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    if (err.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(500).json({ message: "Error deleting user", error });
  }
};

module.exports = {
  home_page,
  add_user_page,
  edit_user_page,
  add_user,
  edit_user,
  remove_user,
};