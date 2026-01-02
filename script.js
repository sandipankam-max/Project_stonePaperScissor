const btnEle = document.querySelectorAll("button")

const userScoreEle=document.getElementById("user-score")

const compScoreEle=document.getElementById("comp-score")

const ResultEle = document.getElementById("Result")

let userScore = 0
let compScore = 0

btnEle.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
       // console.log("You Clicked on ", btn.id);
       // console.log("computer choice", compChoice());
        const result = playRound(btn.id, compChoice())
        //console.log(result);
        ResultEle.textContent = result
    })
})


function compChoice(){
    const choices = ["Rock", "Paper", "Scissor"]

    const randomChoice = Math.floor(Math.random()*choices.length)
    return choices[randomChoice]
}

function playRound(userSelection, compSelection){
    if(userSelection === compSelection){
        return "It's a Tie!"
    }else if(
        (userSelection === "Rock" && compSelection === "Scissor") ||
        (userSelection === "Scissor" && compSelection === "Paper") ||
        (userSelection === "Paper" && compSelection === "Rock")
    ){
        userScore++
        userScoreEle.textContent = userScore
        return`You Win! ${userSelection} beats ${compSelection}`
    }else{
        compScore++
        compScoreEle.textContent = compScore
        return `You lose! ${compSelection} beats ${userSelection}`
    }

    
}
