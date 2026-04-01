import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/info', (req, res) => {
  res.json({
    name: 'Vanguard Fitness',
    motto: 'Stronger Starts Here',
    locations: ['New York', 'Los Angeles', 'Chicago']
  });
});

app.get('/api/store', (req, res) => {
  res.json([
    { id: 1, name: 'Alpha Pre-Workout', price: 49.99, image: '/store.png' },
    { id: 2, name: 'Whey Isolate', price: 64.99, image: '/store.png' },
    { id: 3, name: 'Creatine Monohydrate', price: 29.99, image: '/store.png' }
  ]);
});

app.get('/api/news', (req, res) => {
  res.json([
    { 
      id: 1, 
      date: 'MARCH 6, 2026', 
      tags: ['FOOD AND NUTRITION', 'FIT TIPS'], 
      title: 'Why Do Trainers Suggest a Creatine Loading Phase?', 
      image: '/news1.png'
    },
    { 
      id: 2, 
      date: 'MARCH 4, 2026', 
      tags: ['FIT TIPS', 'LIFESTYLE'], 
      title: 'Is a Gym Membership Worth It? Why Joining Vanguard Pays Off', 
      image: '/news2.png'
    },
    { 
      id: 3, 
      date: 'MARCH 2, 2026', 
      tags: ['WORKOUTS', 'FIT TIPS'], 
      title: 'The Best Forearm Exercises for Muscle Growth', 
      image: '/news3.png'
    }
  ]);
});

app.get('/api/franchise', (req, res) => {
  res.json({
    title: 'VANGUARD FITNESS FRANCHISE',
    description: "Vanguard Fitness offers franchising opportunities both domestically and around the world.",
    cta: "LET'S TALK"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
