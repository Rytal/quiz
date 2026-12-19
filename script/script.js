import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, get, child, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCFOscy7rRZjlDe_SyZhTFBDfVZXj6yoiM",
  authDomain: "myfarebase-e7bd9.firebaseapp.com",
  databaseURL: "https://myfarebase-e7bd9-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "myfarebase-e7bd9",
  storageBucket: "myfarebase-e7bd9.firebasestorage.app",
  messagingSenderId: "49492398520",
  appId: "1:49492398520:web:4d7b8da42a57646f323f4d",
  measurementId: "G-402GBGM2DD"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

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

  const getData = () =>{
    formAnswers.textContent = 'LOAD';

    nextButton.classList.add('d-none');
    prevButton.classList.add('d-none');

    get(child(ref(db), 'questions'))
      .then(snap => playtest(snap.val()))
      .catch(console.error);
  }
    
  btnOpenModal.addEventListener("click",()=>{
    console.log("click");
    modalBlock.classList.add('d-block');
    getData();
  })

  closeModal.addEventListener("click",()=>{
    modalBlock.classList.remove('d-block');
  })

  const playtest = (questions)=>{

    const finalAnswers=[];

    let numberQuestion = 0;

    const renderAnswers = (index)=>{
      questions[index].answers.forEach((answers)=>{
        const answerItem = document.createElement('div');
        answerItem.classList.add('answers-item', 'd-flex', 'flex-column');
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
        case numberQuestion >= 0 && numberQuestion <= questions.length - 1:
          questionTitle.textContent = `${questions[indexQuestion].question}`;
          renderAnswers(indexQuestion);

          nextButton.classList.remove('d-none');
          prevButton.classList.remove('d-none');
          sendButton.classList.add('d-none');

          if (numberQuestion === 0) {
            prevButton.classList.add('d-none');
          }
          break;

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

    sendButton.onclick = () => {
      checkAnswers();
      numberQuestion++;
      renderQuestions(numberQuestion);
      sendButton.classList.add('d-none');

      push(ref(db, 'contacts'), finalAnswers)
        .then(() => console.log('Відправлено', finalAnswers))
        .catch(console.error);
    };
  }
})