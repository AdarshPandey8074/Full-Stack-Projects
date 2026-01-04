const express = require('express');
const router = express.Router();

// EXISTING MODEL
const Todo = require('../models/todo');

// MODELS YOU ACTUALLY USE
const Food = require('../models/Food');
const Health = require('../models/Health');
const Water = require('../models/Water');


// ===============================
// TODO ROUTES
// ===============================

router.get('/todos', (req, res, next) => {
  Todo.find({}, 'action')
    .then((data) => res.json(data))
    .catch(next);
});

router.post('/todos', (req, res, next) => {
  if (!req.body.action) {
    return res.json({ error: 'The input field is empty' });
  }

  Todo.create(req.body)
    .then((data) => res.json(data))
    .catch(next);
});

router.delete('/todos/:id', (req, res, next) => {
  Todo.findOneAndDelete({ _id: req.params.id })
    .then((data) => res.json(data))
    .catch(next);
});


// ===============================
// FOOD (BMI)
// ===============================

router.post('/food', async (req, res, next) => {
  try {
    const { userId, age, weight, height } = req.body;
    const bmi = (weight / (height * height)).toFixed(2);

    const food = await Food.create({
      userId,
      age,
      weight,
      height,
      bmi,
    });

    res.json(food);
  } catch (err) {
    next(err);
  }
});


// ===============================
// HEALTH (CALORIES)
// ===============================

router.post('/health', async (req, res, next) => {
  try {
    const { userId, activityType, durationMinutes, weight } = req.body;

    const MET = {
      gym: 6,
      running: 8.3,
      swimming: 7,
      yoga: 3,
    };

    const caloriesBurnt =
      ((MET[activityType] * weight * durationMinutes) / 60).toFixed(2);

    const log = await Health.create({
      userId,
      activityType,
      durationMinutes,
      caloriesBurnt,
    });

    res.json(log);
  } catch (err) {
    next(err);
  }
});


// ===============================
// WATER
// ===============================

router.post('/water', async (req, res, next) => {
  try {
    const { userId, amountML } = req.body;

    const water = await Water.create({
      userId,
      amountML,
      time: new Date(),
    });

    res.json(water);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
