 const quiz = [
        {
            question: "What is the capital of France?",
            options: { A: "Paris", B: "London", C: "Rome", D: "Berlin" },
            answer: "A"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: { A: "Earth", B: "Mars", C: "Jupiter", D: "Venus" },
            answer: "B"
        },
        {
            question: "Which language is used for web development?",
            options: { A: "Python", B: "C++", C: "JavaScript", D: "Java" },
            answer: "C"
        }
    ];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() 
{
    let q = quiz[currentQuestionIndex];
    document.getElementById('question').innerHTML = q.question
    document.getElementById('option1').innerHTML="A)"+q.options.A
    document.getElementById('option2').innerHTML="B)"+q.options.B
    document.getElementById('option3').innerHTML="C)"+q.options.C
    document.getElementById('option4').innerHTML="D)"+q.options.D
}

function checkAnswer(answer)
{
    let q = quiz[currentQuestionIndex];
    if(answer === q.answer)
    {
        document.getElementById('result').innerHTML  = "Correct"
        score++;
    }
    else
    {
        document.getElementById('result').innerHTML = "Wrong!";
    }
 
currentQuestionIndex++;

setTimeout( ()=>{
    if(currentQuestionIndex < quiz.length)
    {
        loadQuestion();
        document.getElementById('result').textContent = "";

    }
    else
    {
        document.getElementById('question').innerHTML = "Quiz Over! Your score: " + score + "/" + quiz.length;
        document.getElementById('option1').style.display = "none";
        document.getElementById('option2').style.display = "none";
        document.getElementById('option3').style.display = "none";
        document.getElementById('option4').style.display = "none";
        document.getElementById('result').textContent = "";
    }
},1000);
}

loadQuestion(); 