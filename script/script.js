document.addEventListener("DOMContentLoaded",()=>{
  'use strict'

  const btnOpenModal = document.querySelector("#btnOpenModal");
  const modalBlock = document.querySelector("#modalBlock");
  const closeModal = document.querySelector("#closeModal");
  const questionTitle = document.querySelector("#question");
  const formAnswers = document.querySelector("#formAnswers");
  const prevButton = document.querySelector("#prev");
  const nextButton = document.querySelector("#next");

  const questions = [
    {
        question: "Якого кольору бургер?",
        answers: [
            {
                title: 'Стандарт',
                url: './image/burger.png'
            },
            {
                title: 'Чорний',
                url: './image/burgerBlack.png'
            }
        ],
        type: 'radio'
    },
    {
        question: "З якого м'яса котлета?",
        answers: [
            {
                title: 'Курка',
                url: './image/chickenMeat.png'
            },
            {
                title: 'Яловичина',
                url: './image/beefMeat.png'
            },
            {
                title: 'Свинина',
                url: './image/porkMeat.png'
            }
        ],
        type: 'radio'
    },
    {
        question: "Додаткові інгредієнти ?",
        answers: [
            {
                title: 'Помідор',
                url: './image/tomato.png'
            },
            {
                title: 'Огірок',
                url: './image/cucumber.png'
            },
            {
                title: 'Салат',
                url: './image/salad.png'
            },
            {
                title: 'Цибуля',
                url: './image/onion.png'
            }
        ],
        type: 'checkbox'
    },
    {
        question: "Додати соус?",
        answers: [
            {
                title: 'Часниковий',
                url: './image/sauce1.png'
            },
            {
                title: 'Томатний',
                url: './image/sauce2.png'
            },
            {
                title: 'Гірчичний',
                url: './image/sauce3.png'
            }
        ],
        type: 'radio'
    }
];
    
  btnOpenModal.addEventListener("click",()=>{
    console.log("click");
    modalBlock.classList.add('d-block');
    playtest();
  })

  closeModal.addEventListener("click",()=>{
    modalBlock.classList.remove('d-block');
  })

  const playtest = ()=>{

    let numberQuestion = 0;

    const renderAnswers = (index)=>{
      questions[index].answers.forEach((answers)=>{
        const answerItem = document.createElement('div');
        answerItem.classList.add('answers-item', 'd-flex', 'flex-column');
        answerItem.innerHTML = `
        <input type="radio" id=${answers.title} name="answer" class="d-none">
        <label for=${answers.title} class="d-flex flex-column justify-content-between">
          <img class="answerImg" src=${answers.url} alt="burger">
          <span>${answers.title}</span>
        </label>
      `;
      formAnswers.appendChild(answerItem);
      })
    }

    const renderQuestions=(indexQuestion)=>{
      formAnswers.innerHTML = "";
      questionTitle.textContent = `${questions[indexQuestion].question}`;
      renderAnswers(indexQuestion);

      if(numberQuestion === 0){
        prevButton.classList.add('d-none');
      }else{
        prevButton.classList.remove('d-none');
      }

      if(numberQuestion === questions.length - 1){
        nextButton.classList.add('d-none');
      }else{
        nextButton.classList.remove('d-none');
      }
      
    }
    renderQuestions(numberQuestion);

    prevButton.onclick=()=>{
      numberQuestion--;
      renderQuestions(numberQuestion);
    }

    nextButton.onclick=()=>{
      numberQuestion++;
      renderQuestions(numberQuestion);
    }
}
})