"use strict";

module.exports = {
  index: (req, res) => {
    res.render("HOME ROUTE WORKS");
  },
  contact: (req, res) => {
    res.render("contact");
  },
  chat: (req, res) => {
    res.render("chat");
  }
};
