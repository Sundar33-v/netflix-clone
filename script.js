const questions =
document.querySelectorAll(".faq-question");

questions.forEach((btn)=>{

    btn.addEventListener("click",()=>{

        const answer =
        btn.nextElementSibling;

        answer.classList.toggle("show");

    });

});