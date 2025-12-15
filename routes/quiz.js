const express = require('express');
const router = express.Router();
const Result = require('../model/Result');

router.get('/', (req, res) => res.render('index'));

router.get('/username', (req, res) => res.render('username', { error: null }));

router.post('/username', async (req, res) => {
  const { username } = req.body;

  if (!username) return res.render('username', { error: 'Username is required' });

  const exists = await Result.findOne({ name: username });
  if (exists) return res.render('username', { error: 'Username already exists. Choose another.' });

  res.redirect(`/quiz?username=${username}`);
});

router.get('/quiz', (req, res) => {
  const { username } = req.query;
  if (!username) {
    return res.redirect('/');
  }
  res.render('quiz', { username });
});

router.post('/submit', async (req, res) => {
  const { name, score } = req.body;
  await Result.create({ name, score });
  res.redirect(`/goodbye/${name}/${score}`);
});

router.get('/leaderboard', async (req, res) => {
  const results = await Result.find().sort({score: -1});
  res.render('leaderboard', { results });
});

router.get('/goodbye/:user/:score', async (req, res) => {
  const u = req.params.user;
  const s = req.params.score;
  res.render('goodbye', { user: u, score: s});
});

module.exports = router;
