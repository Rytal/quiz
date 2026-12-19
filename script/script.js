document.addEventListener("DOMContentLoaded",()=>{
  'use strict'

  const btnOpenModal = document.querySelector("#btnOpenModal");
  const modalBlock = document.querySelector("#modalBlock");
  const closeModal = document.querySelector("#closeModal");
  const questionTitle = document.querySelector("#question");
  const formAnswers = document.querySelector("#formAnswers");
  const prevButton = document.querySelector("#prev");
  const nextButton = document.querySelector("#next");
  const sendButton = document.querySelector("#send");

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

    let finalAnswers=[];

    let numberQuestion = 0;

    const renderAnswers = (index)=>{
      questions[index].answers.forEach((answers)=>{
        const answerItem = document.createElement('div');
        answerItem.classList.add('answers-item', 'd-flex', 'flex-column');
        //<div class="answers-item d-flex flex-column">
        answerItem.innerHTML = `
        <input type="${questions[index].type}" id=${answers.title} name="answer" value=${answers.title} class="d-none">
        <label for=${answers.title} class="d-flex flex-column justify-content-between">
          <img class="answerImg" src=${answers.url} alt="burger">
          <span>${answers.title}</span>
        </label>
      `;
      formAnswers.appendChild(answerItem);
      })
    }

    const renderQuestions = (indexQuestion) => {
      formAnswers.innerHTML = "";

      switch (true) {
        // Питання з варіантами відповідей
        case numberQuestion >= 0 && numberQuestion <= questions.length - 1:
          questionTitle.textContent = `${questions[indexQuestion].question}`;
          renderAnswers(indexQuestion);

          nextButton.classList.remove('d-none');
          prevButton.classList.remove('d-none');
          sendButton.classList.add('d-none');

          // На першому питанні немає кнопки "назад"
          if (numberQuestion === 0) {
            prevButton.classList.add('d-none');
          }
          break;

        // Останній крок: введення номера телефону
        case numberQuestion === questions.length:
          questionTitle.textContent = '';
          nextButton.classList.add('d-none');
          prevButton.classList.add('d-none');
          sendButton.classList.remove('d-none');

          formAnswers.innerHTML = `
            <div class="input-group-prepend">
              <span class="input-group-text">Введіть номер телефону</span>
            </div>
            <input type="text" id="NumberPhon" class="form-control" placeholder="Номер телефону" aria-label="Username" aria-describedby="basic-addon1">
          `;
          break;

        // Фінальне повідомлення
        case numberQuestion === questions.length + 1:
          formAnswers.innerHTML = 'Дякую за вибір! Наш менеджер Вам зателефонує!';
          setTimeout(() => {
            modalBlock.classList.remove('d-block');
          }, 2000);
          break;
      }
    };
    renderQuestions(numberQuestion);

    const checkAnswers = ()=>{
      const obj = {};

      const inputs = [...formAnswers.elements].filter((input)=>input.checked || input.id==="NumberPhon");
      //console.log(inputs);
      inputs.forEach((input, index)=>{
        if(numberQuestion >= 0 && numberQuestion <= questions.length-1){
          obj[`${index}_${questions[numberQuestion].question}`]=input.value;
        }
        if(numberQuestion === questions.length){
          obj['Number Phone']=input.value;
        }
      });
      finalAnswers.push(obj);
      console.log(finalAnswers);
    }

    
    prevButton.onclick=()=>{
      numberQuestion--;
      renderQuestions(numberQuestion);
    }

    nextButton.onclick=()=>{
      checkAnswers();
      numberQuestion++;
      renderQuestions(numberQuestion);
    }

    sendButton.onclick=()=>{
      checkAnswers();
      numberQuestion++
      renderQuestions(numberQuestion);
      console.log(finalAnswers)
    }
}
})