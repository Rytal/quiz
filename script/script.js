document.addEventListener("DOMContentLoaded",()=>{
    const btnOpenModal = document.querySelector("#btnOpenModal");
    const modalBlock = document.querySelector("#modalBlock");
    const closeModal = document.querySelector("#closeModal");
    const questionTitle = document.querySelector("#question");
    const formAnswers = document.querySelector("#formAnswers");
    const burgerName = "Стандарт";
    const burgerImage = "./image/burger.png";
    const burgerNameBlack = "Чорний";
    const burgerImageBlack = "./image/burgerBlack.png";
    
    btnOpenModal.addEventListener("click",()=>{
        modalBlock.classList.add('d-block');
        playtest();
    })

    closeModal.addEventListener("click",()=>{
        modalBlock.classList.remove('d-block');

    })

    const playtest = function(){
        questionTitle.textContent = "Якого кольору бургер бажаєте?";
        formAnswers.innerHTML = `
            <div class="answers-item d-flex flex-column">
                <input type="radio" id="answerItem1" name="answer" class="d-none">
                <label for="answerItem1" class="d-flex flex-column justify-content-between">
                  <img class="answerImg" src="${burgerImage}" alt="burger">
                  <span>${burgerName}</span>
                </label>
              </div>
              <div class="answers-item d-flex justify-content-center">
                <input type="radio" id="answerItem2" name="answer" class="d-none">
                <label for="answerItem2" class="d-flex flex-column justify-content-between">
                  <img class="answerImg" src="${burgerImageBlack}" alt="burger">
                  <span>${burgerNameBlack}</span>
                </label>
              </div>
        `;

        console.log('test');
    }
})