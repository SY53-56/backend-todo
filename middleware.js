// Middleware to check if a user is logged in
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    // Save the URL the user was trying to access
    req.session.returnTo = req.originalUrl;

    // Show flash message
    req.flash('error', 'You must be signed in first!');

    // Redirect to login page
    return res.redirect('/login');
  }
  // If authenticated, continue to next middleware/route
  next();
};


