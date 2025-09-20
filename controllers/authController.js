const User = require('../models/User');

exports.getRegister = (req, res) => res.render('register', { error: null });
exports.postRegister = async (req, res) => {
  try {
    const { username, password, email, phone } = req.body;
    await User.create({ username, password, email, phone });
    res.redirect('/auth/login');
  } catch (err) {
    res.status(400).render('register', { error: err.message });
  }
};

exports.getLogin = (req, res) => res.render('login', { error: null });
exports.postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).render('login', { error: 'Sai tài khoản hoặc mật khẩu' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).render('login', { error: 'Sai tài khoản hoặc mật khẩu' });
    req.session.userId = user._id.toString();
    req.session.username = user.username;
    res.redirect('/');
  } catch (err) {
    res.status(500).render('login', { error: 'Lỗi hệ thống' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
};

exports.getForgot = (req, res) => res.render('forgot', { info: null });
exports.postForgot = async (req, res) => {
  // Demo only: show info message
  res.render('forgot', { info: 'Nếu tài khoản tồn tại, chúng tôi đã ghi nhận yêu cầu. (Demo không gửi email)' });
};
