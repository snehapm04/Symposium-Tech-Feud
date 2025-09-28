# CS Quiz Game - Family Feud Style

A fun, interactive Computer Science themed quiz game built with Next.js, inspired by the popular Family Feud TV show format. Perfect for CS students, coding bootcamps, or tech team building events!

## 🎮 Game Overview

This is a two-team quiz game where teams compete to answer CS-related questions. Each question has multiple answers ranked by score, and teams take turns revealing answers to accumulate points. The team with the highest score after all questions wins!

## ✨ Features

- **Two-Team Competition**: Alternating turns between Team 1 and Team 2
- **Interactive Card Flip Animation**: Smooth 3D card flip animations using Framer Motion
- **Dynamic Scoring System**: Different point values for each answer (100, 75, 50, 25)
- **Visual Team Indicators**: Clear indication of which team's turn it is
- **Responsive Design**: Works on desktop and mobile devices
- **CS-Themed Questions**: Fun questions about programming, computer science, and developer life

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or later
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd leaderboard/project
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the game.

## 🎯 How to Play

1. **Start the Game**: The game begins with Team 1's turn
2. **Answer Questions**: Click on numbered cards to reveal answers
3. **Score Points**: Each revealed answer adds points to the current team's score
4. **Switch Turns**: After each question, teams alternate turns
5. **Win the Game**: The team with the highest total score after all questions wins!

### Scoring System
- **1st Answer**: 100 points
- **2nd Answer**: 75 points  
- **3rd Answer**: 50 points
- **4th Answer**: 25 points

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 13.5.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 📁 Project Structure

```
project/
├── app/
│   ├── components/
│   │   ├── QuizCard.tsx       # Interactive flip card component
│   │   └── ProgressBar.tsx    # Progress indicator component
│   ├── data/
│   │   └── questions.ts       # Quiz questions and answers
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout component
│   └── page.tsx               # Main game page
├── components/ui/             # Reusable UI components
├── lib/
│   └── utils.ts               # Utility functions
├── package.json
└── README.md
```

## 🎨 Customization

### Adding New Questions

Edit the `app/data/questions.ts` file to add new questions:

```typescript
{
  question: "Your new question here?",
  options: [
    { answer: "BEST ANSWER", score: 100 },
    { answer: "GOOD ANSWER", score: 75 },
    { answer: "OKAY ANSWER", score: 50 },
    { answer: "WORST ANSWER", score: 25 }
  ],
}
```

### Styling

The game uses Tailwind CSS for styling. Key colors:
- **Primary Blue**: `#1947BA`
- **Accent Yellow**: `#FBBF24` (yellow-400)
- **Background**: Black (`bg-black`)

### Animation Customization

Card flip animations can be modified in `QuizCard.tsx` by adjusting the Framer Motion properties.

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Sample Questions Included

The game comes with 9 pre-loaded CS-themed questions covering:
- Study habits for CS exams
- Programming languages
- Sorting algorithms
- Developer tools and habits
- Java features
- Coding essentials
- Career motivations
- Developer frustrations
- Common programming excuses

## 🐛 Troubleshooting

### Common Issues

1. **Animations not working**: Ensure Framer Motion is properly installed
2. **Styling issues**: Check if Tailwind CSS is configured correctly
3. **Build errors**: Verify all TypeScript types are correct

### Getting Help

- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Framer Motion guides](https://www.framer.com/motion/)
- Open an issue on the repository

---

**Have fun playing and learning CS concepts! 🎓💻**