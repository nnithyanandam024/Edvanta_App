const express = require('express');
const router = express.Router();
const Gamification = require('../models/Gamification');

// Mock Quiz Bank. In reality, this would be fetched from Python AI engine or a DB collection
const QUIZ_BANK = {
    general: [
        { id: 'q1', type: 'multiple-choice', question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], answer: 1 },
        { id: 'q2', type: 'multiple-choice', question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'], answer: 2 },
        { id: 'q3', type: 'true-false', question: 'React Native compiles to native machine code.', options: ['True', 'False'], answer: 1 }
    ],
    react: [
        { id: 'q4', type: 'multiple-choice', question: 'What hook is used for side effects?', options: ['useState', 'useMemo', 'useEffect', 'useReducer'], answer: 2 },
        { id: 'q5', type: 'true-false', question: 'FlashList is a drop-in replacement for FlatList.', options: ['True', 'False'], answer: 0 }
    ]
};

// GET /api/quizzes?topic=general
router.get('/', (req, res) => {
    const topic = req.query.topic || 'general';
    let questions = QUIZ_BANK[topic] || QUIZ_BANK['general'];

    // Send without answers for the client
    const clientQuestions = questions.map(q => ({
        id: q.id,
        type: q.type,
        question: q.question,
        options: q.options
    }));

    res.status(200).json({ success: true, data: { topic, questions: clientQuestions } });
});

// POST /api/quizzes/submit
router.post('/submit', async (req, res) => {
    try {
        const { studentId, answers } = req.body;
        // answers expected as { 'q1': 1, 'q2': 2 } ...

        let score = 0;
        let total = 0;

        // Evaluate answers
        Object.values(QUIZ_BANK).flat().forEach(q => {
            if (answers.hasOwnProperty(q.id)) {
                total++;
                if (answers[q.id] === q.answer) {
                    score++;
                }
            }
        });

        const isPerfect = score === total;
        const coinsEarned = score * 2 + (isPerfect ? 5 : 0); // 2 coins per right answer, 5 bonus for perfect

        // Update Gamification
        let gRecord = await Gamification.findOne({ studentId });
        if (!gRecord) {
            gRecord = new Gamification({ studentId });
        }

        gRecord.coins += coinsEarned;
        await gRecord.save();

        res.status(200).json({
            success: true,
            data: {
                score,
                total,
                coinsEarned,
                newTotalCoins: gRecord.coins,
                isPerfect
            }
        });

    } catch (error) {
        console.error('Quiz submit error:', error);
        res.status(500).json({ success: false, message: 'Failed to process quiz results' });
    }
});

module.exports = router;
