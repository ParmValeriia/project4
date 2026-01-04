import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TextQuestion from './components/TestQuestion'
import StartQuiz from './components/StartQuiz'
import QuizResults from './components/QuizResults'

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false

    };

    this.StartQuiz = this.StartQuiz.bind(this);
    this.nextQuestion = this.nextQuestion.bind(this)
    this.prevQuestion = this.prevQuestion.bind(this)
    this.stopQuiz = this.stopQuiz.bind(this)
    this.tryAgain = this.tryAgain.bind(this)

  }
  StartQuiz() {
    this.setState({ isQuizStarted: true })
  }


  nextQuestion() {
    if (this.state.questionNumber !== this.quiz1.lenght - 1)
      this.setState({ questionNumber: this.state.questionNumber + 1 });
  }

  prevQuestion() {
    if (this.state.questionNumber > 0)
      this.setState({ questionNumber: this.state.questionNumber - 1 });
  }

  tryAgain() {
    this.setState({ showResults: false })
    this.setState({ userAnswers: [] })
    this.setState({ questionNumber: 0 })
    this.setState({ isQuizStarted: false })
  }
  stopQuiz(answers) {
    this.setState({ isQuizStarted: false })
    this.setState({ userAnswers: answers })
    this.setState({ showResults: true })
  }



  quiz1 = {
    quizName: "HTML test",
    quizDescription: "Test your HTML knowledge",
    time: 300,
    questions: [
      {
        questionId: 1,
        questionText: "Which tag is used for styling?",
        answers: ["h1", "style", "script", "input"],
        correctAnswer: "style",
      },
      {
        questionId: 2,
        questionText: "Which tag is used to create a hyperlink?",
        answers: ["link", "a", "href", "url"],
        correctAnswer: "a",
      },
      {
        questionId: 3,
        questionText: "Which attribute is used to add an image source?",
        answers: ["src", "href", "alt", "link"],
        correctAnswer: "src",
      },
      {
        questionId: 4,
        questionText: "Which tag is used to create a numbered list?",
        answers: ["ul", "li", "ol", "list"],
        correctAnswer: "ol",
      },
      {
        questionId: 5,
        questionText: "Which tag is used to insert an image?",
        answers: ["img", "image", "pic", "src"],
        correctAnswer: "img",
      },
      {
        questionId: 6,
        questionText: "Which tag is used for the largest heading?",
        answers: ["h6", "head", "h1", "header"],
        correctAnswer: "h1",
      },
    ],
  };




  render() {
    return (
      <>
        <Header />
        <main>
          {this.state.isQuizStarted ? (
            <TextQuestion
              questionId={this.quiz1.questions[this.state.questionNumber].questionId}
              questionText={this.quiz1.questions[this.state.questionNumber].questionText}
              answers={this.quiz1.questions[this.state.questionNumber].answers}
              next={this.nextQuestion}
              prev={this.prevQuestion}
              stop={this.stopQuiz}
              count={this.quiz1.questions.length}
              time={this.quiz1.time}

            />
          ) : this.state.showResults ? (
            <QuizResults name={this.quiz1.quizName}
              result={this.state.userAnswers.length}
              count={this.quiz1.questions.length}
              tryAgain={this.tryAgain}
              info={this.quiz1}
              results = {this.state.userAnswers}
            />
          ) : (
            <StartQuiz
              name={this.quiz1.quizName}
              description={this.quiz1.quizDescription}
              StartQuiz={this.StartQuiz} />
          )
          }
        </main>
        <Footer />
      </>
    )
  }
}
