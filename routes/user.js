const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

// Default route -> Redirect to register page
router.get("/", (req, res) => {
  res.redirect("/register");
});

// Show register form
router.get("/register", (req, res) => {
  res.render("security/register"); // Assuming register & login are on the same page
});

// Handle register logic
router.post(
  "/register",
  async (req, res, next) => {
    try {
      const { username, email, password } = req.body;

      // Validate input
      if (!username || !email || !password) {
        req.flash("error", "All fields are required.");
        return res.redirect("/register");
      }


      // Create user
      const user = new User({ username, email });
      const safePassword = Array.isArray(password)
        ? password[0]
        : String(password);

      const registeredUser = await User.register(user, safePassword);

      // Log in the user after registration
      req.login(registeredUser, (err) => {
        if (err) return next(err);
        req.flash("success", "Welcome to To-Do App!");
        res.redirect("/main"); // Redirect to dashboard or main page
      });
    } catch (err) {
      if (err.name === "UserExistsError") {
        req.flash("error", "Username is already taken.");
        return res.redirect("/register");
      }
      console.error("Registration error:", err);
      req.flash("error", "Something went wrong. Try again.");
      res.redirect("/register");
    }
  }
);

// Show login form
router.get("/login", (req, res) => {
  res.render("security/login");
});

// Handle login logic
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  (req, res) => {
    req.flash("success", "Welcome back!");
    const redirectUrl = req.session.returnTo || "/main";
    delete req.session.returnTo;
    res.redirect(redirectUrl);
  }
);

// Logout
router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    req.flash("success", "Logged out successfully!");
    res.redirect("/register");
  });
});

module.exports = router;
