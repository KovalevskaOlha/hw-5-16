import {useState} from 'react';
import { Section } from './components/Section/Section';
import { Feedback } from './components/Feedback/Feedback';
import { Statistics } from './components/Statistics/Statistics';
import { Notification } from './components/Notification/Notification';
import './App.css';

export default function App() {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const handleFeedback = (option) => {
    setFeedback(prev => ({
      ...prev,
      [option]: prev[option] + 1,
    }));
  };

  const { good, neutral, bad } = feedback;
  const total = good + neutral + bad;
  const positivePercentage =
    total > 0 ? Math.round((good / total) * 100) : 0;

  return (
    <div className="App">
      <Section title="Please leave feedback">
        <Feedback onLeaveFeedback={handleFeedback} />
      </Section>

      <Section title="Statistics">
        {total > 0 ? (
          <Statistics
            good={good}
            neutral={neutral}
            bad={bad}
            total={total}
            positivePercentage={positivePercentage}
          />
        ) : (
          <Notification message="There is no feedback" />
        )}
      </Section>
    </div>
  );
}
