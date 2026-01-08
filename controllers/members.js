const User = require('../models/User');

/**
 * GET /members
 * Member form page.
 */
exports.getMembers = async (req, res) => {
  try {
    const members = await User.find().lean();
    console.log('members: ', members);
    res.render('members', {
      title: 'Members',
      members,
    });
  } catch (err) {
    req.flash('errors', {
      msg: 'Error retrieving Members',
    });
    console.log('Error retreiving Members', err);
  }
};
