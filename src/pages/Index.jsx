import React, { useState } from "react";
import { Button } from "../components/ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui";
import { Label } from "../components/ui";
import { RadioGroup, RadioGroupItem } from "../components/ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui";

const FRIENDS = ["Wave", "Mhee", "Mos", "Game", "P", "Beam", "Nice", "Kaewkla"];

const QUESTIONS = [
  {
    id: 1,
    question: "What comes next in the sequence: 2, 4, 8, 16, ?",
    options: ["24", "32", "20", "18"],
    correct: "32"
  },
  {
    id: 2,
    question: "If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies?",
    options: ["Yes", "No", "Maybe", "Cannot determine"],
    correct: "Yes"
  },
  {
    id: 3,
    question: "What is the missing number? 3, 6, 11, 18, 27, ?",
    options: ["36", "38", "40", "42"],
    correct: "38"
  },
  {
    id: 4,
    question: "Which word doesn't belong? Dog, Cat, Bird, Table, Fish",
    options: ["Dog", "Cat", "Table", "Fish"],
    correct: "Table"
  },
  {
    id: 5,
    question: "If you rearrange the letters 'CIFAIPC' you would have the name of a(n):",
    options: ["Ocean", "Country", "City", "Animal"],
    correct: "Ocean"
  },
  {
    id: 6,
    question: "Complete the analogy: Book is to Reading as Fork is to:",
    options: ["Drawing", "Eating", "Writing", "Stirring"],
    correct: "Eating"
  },
  {
    id: 7,
    question: "What is the next number in the sequence: 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "13", "15", "10"],
    correct: "13"
  },
  {
    id: 8,
    question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["5 minutes", "100 minutes", "20 minutes", "10 minutes"],
    correct: "5 minutes"
  },
  {
    id: 9,
    question: "Which number should replace the question mark? 4, 9, 16, 25, 36, ?",
    options: ["45", "49", "48", "47"],
    correct: "49"
  },
  {
    id: 10,
    question: "What is the odd one out? Triangle, Circle, Square, Rectangle, Pentagon",
    options: ["Triangle", "Circle", "Square", "Pentagon"],
    correct: "Circle"
  },
  {
    id: 11,
    question: "If you have a 3-gallon jug and a 5-gallon jug, how can you measure exactly 4 gallons?",
    options: ["Fill the 5-gallon jug", "Use both jugs strategically", "Fill the 3-gallon twice", "It's impossible"],
    correct: "Use both jugs strategically"
  },
  {
    id: 12,
    question: "What comes next? AZ, BY, CX, DW, ?",
    options: ["EV", "EU", "FV", "EW"],
    correct: "EV"
  },
  {
    id: 13,
    question: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
    options: ["$0.10", "$0.05", "$0.15", "$0.20"],
    correct: "$0.05"
  },
  {
    id: 14,
    question: "Find the missing number: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "38"],
    correct: "42"
  },
  {
    id: 15,
    question: "Which of these can be arranged into a 5-letter English word?",
    options: ["HCPAT", "RAPIS", "RTEAW", "DLIEY"],
    correct: "RTEAW"
  },
  {
    id: 16,
    question: "What is the value of X? 5 + 3 × 2 - 4 ÷ 2 = X",
    options: ["7", "9", "11", "8"],
    correct: "9"
  },
  {
    id: 17,
    question: "If you rotate the word 'TOY' 180 degrees, what do you get?",
    options: ["YOT", "AOL", "TOY", "Nothing readable"],
    correct: "YOT"
  },
  {
    id: 18,
    question: "What number is one half of one quarter of one tenth of 800?",
    options: ["10", "5", "15", "20"],
    correct: "10"
  },
  {
    id: 19,
    question: "Which of the following is different from the others?",
    options: ["10/2", "15/3", "20/4", "25/6"],
    correct: "25/6"
  },
  {
    id: 20,
    question: "Complete the pattern: O, T, T, F, F, S, S, E, ?",
    options: ["N", "T", "E", "F"],
    correct: "N"
  }
];

const Index = () => {
  const [step, setStep] = useState("select");
  const [selectedFriend, setSelectedFriend] = useState("");
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleStartTest = () => {
    if (selectedFriend) {
      setStep("test");
      setAnswers({});
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateResult = () => {
    const name = selectedFriend.toLowerCase();

    if (name === "mhee" || name === "wave") {
      const negativeIQ = Math.floor(Math.random() * 50) + 100;
      return {
        iq: -negativeIQ,
        description: "Remarkably unique cognitive pattern detected. Your brain operates on a wavelength science hasn't discovered yet. Some might call it 'differently abled thinking' - we call it 'creatively challenged'. And also considered as Autism spectrum disorder (ASD) "
      };
    }

    if (name === "nice") {
      const highIQ = Math.floor(Math.random() * 30) + 190;
      return {
        iq: highIQ,
        description: "Extraordinary genius level! Your cognitive abilities are off the charts. You possess exceptional analytical thinking, pattern recognition, and problem-solving capabilities. Truly remarkable! 🌟"
      };
    }

    const normalIQ = Math.floor(Math.random() * 40) + 150;
    return {
      iq: normalIQ,
      description: "Superior intelligence! You demonstrate excellent cognitive abilities with strong analytical and reasoning skills. Your problem-solving capabilities are well above average. 🎯"
    };
  };

  const handleSubmit = () => {
    const calculatedResult = calculateResult();
    setResult(calculatedResult);
    setStep("result");
  };

  const handleReset = () => {
    setStep("select");
    setSelectedFriend("");
    setAnswers({});
    setResult(null);
  };

  const allQuestionsAnswered = QUESTIONS.every(q => answers[q.id]);

  if (step === "select") {
    return (
      <div className="page-root">
        <Card className="card narrow">
          <CardHeader className="card-header center">
            <CardTitle className="h-xl">IQ Test Pro</CardTitle>
            <CardDescription className="card-description">
              Professional cognitive assessment tool
            </CardDescription>
          </CardHeader>
          <CardContent className="card-content">
            <div>
              <Label htmlFor="friend-select" className="form-label">
                Select Participant
              </Label>
              <div style={{position: 'relative'}}>
                <Select value={selectedFriend} onValueChange={setSelectedFriend}>
                  <SelectTrigger id="friend-select" className="select-trigger">
                    <SelectValue placeholder="Choose your name" />
                  </SelectTrigger>
                  <SelectContent className="select-content">
                    {FRIENDS.map(friend => (
                      <SelectItem key={friend} value={friend} className="select-item">
                        {friend}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div style={{marginTop:12}}>
              <Button 
                onClick={handleStartTest} 
                disabled={!selectedFriend}
                className="btn btn-primary full"
                size="lg"
              >
                Begin Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === "test") {
    return (
      <div className="page-root test-page">
        <div className="container">
          <Card className="card">
            <CardHeader>
              <CardTitle className="h-xl">IQ Assessment</CardTitle>
              <CardDescription>
                Participant: <span className="muted">{selectedFriend}</span>
              </CardDescription>
            </CardHeader>
          </Card>

          {QUESTIONS.map((q, index) => (
            <Card key={q.id} className="card question-card">
              <CardHeader>
                <CardTitle className="">Question {index + 1} of {QUESTIONS.length}</CardTitle>
                <CardDescription className="muted" style={{marginTop:6}}>
                  {q.question}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[q.id] || ""}
                  onValueChange={(value) => handleAnswerChange(q.id, value)}
                >
                  {q.options.map((option) => (
                    <div key={option} className="option-row">
                      <RadioGroupItem value={option} id={`q${q.id}-${option}`} />
                      <Label 
                        htmlFor={`q${q.id}-${option}`}
                        className="option-label"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}

          <div className="actions">
            <Button variant="outline" onClick={handleReset} className="btn btn-outline full">
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!allQuestionsAnswered}
              className="btn btn-primary full"
              size="lg"
            >
              Submit Test
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-root">
      <Card className="card wide">
        <CardHeader className="card-header center">
          <CardTitle className="h-xl">Test Results</CardTitle>
          <CardDescription className="card-description">
            {selectedFriend}'s Cognitive Assessment
          </CardDescription>
        </CardHeader>
        <CardContent className="card-content">
          <div className="center" style={{padding:'28px 12px'}}>
            <div style={{marginBottom:12}}>
              <p className="muted" style={{textTransform:'uppercase',fontSize:12,letterSpacing:1}}>IQ Score</p>
              <p className={`score ${result && result.iq < 0 ? 'negative' : 'positive'}`}>
                {result?.iq}
              </p>
            </div>
            <div style={{maxWidth:640,margin:'8px auto'}}>
              <p className="muted" style={{lineHeight:1.5}}>{result?.description}</p>
            </div>
          </div>
          <Button onClick={handleReset} className="btn btn-primary full" size="lg">
            Take Another Test
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
