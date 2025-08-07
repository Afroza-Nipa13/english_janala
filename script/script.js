 document.getElementById("footer").style.display="block";
 document.getElementById("nav-bar").style.display ="none";
 document.getElementById("hero").style.display ="block";
document.getElementById("vocabulary-container").style.display="none";
document.getElementById("askedQuestion").style.display="none";

const showLoader=()=>{
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("vocabulary-container").classList.add("hidden");
}

const hideLoader=()=>{
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("vocabulary-container").classList.remove("hidden");
    
}

 function removeActiveClass () {
    const activeButtons = document.getElementsByClassName("active");
    
    for(btn of activeButtons){
        btn.classList.remove("active");
    }
    
    
    
 }

 

document.getElementById("login").addEventListener("click",function(event){
    // console.log("login button dhorsi");
    const accountName = document.getElementById("nameInput").value;
    const accountPassword = document.getElementById("passwordInput").value;
    const convertedPinNumber =parseInt(accountPassword);
   
    if(accountName){
        // console.log(accountName);
        if(convertedPinNumber === 123456){
            
        document.getElementById("footer").style.display="none";
        document.getElementById("nav-bar").style.display ="block";
        document.getElementById("hero").style.display ="none";
        document.getElementById("vocabulary-container").style.display="block";
        document.getElementById("askedQuestion").style.display="block";
        //  alert("Welcome to the world of easy English learning!!")
            swal.fire({
                title:"অভিনন্দন!!",
                text:"চলুন, আজ নতুন কিছু শেখা যাক !!",
                icon:"success",
                confirmButtonText:"OK"
            });
        
        }
        else{
            alert("Please input the required pin number")
        }
    }
    else{
        alert("Please enter your name first..")
}
})



function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-EN'; // English
    window.speechSynthesis.speak(utterance);
    displayDetails(word);
  }


document.getElementById("logoutBtn").addEventListener("click",function(event){
document.getElementById("footer").style.display="block";
document.getElementById("nav-bar").style.display ="none";
document.getElementById("hero").style.display ="block";
document.getElementById("vocabulary-container").style.display="none";
document.getElementById("askedQuestion").style.display="none";
})


function loadLevels(){
    
   fetch("https://openapi.programming-hero.com/api/levels/all")
   .then(response => response.json())
   .then((data)=> displayLevels(data.data));
}

const loadWordsByLevels=(level)=>{
    showLoader();
    
    const url = (`https://openapi.programming-hero.com/api/level/${level}`);
    console.log(url);
    

    fetch(url)
    .then((res)=>res.json())
    .then((data)=>{
        removeActiveClass ()
        const clickedButton = document.getElementById(`btn-${level}`);
        clickedButton.classList.add("active");
        displayWordsByLevels(data.data)
    });

}




const loadDetails=(wordId)=>{
    console.log(wordId);
    const url=`https://openapi.programming-hero.com/api/word/${wordId}`;
    fetch(url)
    .then(res=>res.json())
    .then((data)=>{
        displayDetails(data.data);
        
    });
}

const displayDetails =(word)=>{
    // pronounceWord(word.word)
    console.log(word);
    document.getElementById("word_details").showModal();
    const wordDetailsContainer = document.getElementById("wordDetailsContainer");
    wordDetailsContainer.innerHTML =`
    
    <div class="card bg-base-100 card-md shadow-sm">
  <div class="card-body">
    <h1 class="card-title font-bold text-2xl">${word.word}(<img src="https://img.icons8.com/?size=24&id=85796&format=png">: ${word.pronunciation})</h1>
    <h2 class="card-title">Example</h2>
    <p>${word.sentence}</p>
    <h2 class="font-semibold text-lg">সমার্থক শব্দ গুলো</h2>
    <div class="card-actions">
    
      <p class="text-center font-semibold px-1 py-1 rounded-md bg-base-200">${word?.synonyms?.[0] ?? 'সমার্থক শব্দ পাওয়া যায়নি'}</p>
      <p class="text-center font-semibold px-1 py-1 rounded-md bg-base-200">${word?.synonyms?.[1] ??'সমার্থক শব্দ পাওয়া যায়নি'}</p>
      <p class="text-center font-semibold px-1 py-1 rounded-md bg-base-200">${word?.synonyms?.[2] ??'সমার্থক শব্দ পাওয়া যায়নি'}</p>
    </div>
  </div>
</div>
    `;
}


const displayWordsByLevels=(levelNames)=>{
    
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML ="";
    if(levelNames.length == 0){
        wordContainer.innerHTML =`
        <div class="col-span-full text-center flex flex-col justify-center items-center py-10">
                <img src="./assets/alert-error.png" alt="">
                <p class="text-sm text-gray-400 text-center mb-3">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-4xl font-medium text-center text-black">নেক্সট Lesson এ যান</h2>
            </div>
        
        `;
        hideLoader()
        return;
        
    }
    levelNames.forEach(level=>{
       const wordCard = document.createElement("div");
        wordCard.innerHTML=`
         <div class="card bg-white card-md shadow-lg m-3 py-3 px-3">
  <div class="card-body  hover:bg-blue-100">
    <h2 class="text-center text-2xl font-bold">${level.word}</h2>
    <p class="text-center font-semibold text-gray-700 mb-3">Meaning/Pronunciation</p>
    <p class="text-2xl text-center font-semibold text-black mb-3">${level?.meaning?? 'No Word Found'} / ${level.pronunciation}</p>
    <div class="flex justify-between card-actions">
      <button onclick="loadDetails(${level.id})" class="btn rounded-lg"><img class="w-4" src="https://cdn-icons-png.flaticon.com/128/108/108153.png" alt=""></button>
      <button onclick="pronounceWord(${level.word})"  class="btn rounded-lg"><img class="w-4" src="https://cdn-icons-png.flaticon.com/128/727/727269.png" alt=""></button>
      
    </div>
  </div>
</div>       
        
        
        `;

        wordContainer.appendChild(wordCard)
       
    });

    hideLoader();
};
const displayLevels=(levels)=>{
    // console.log(levels)
    const levelContainer =document.getElementById("category-container");
    for(let level of levels){
        // console.log(level);
        const div = document.createElement("div");
        div.innerHTML=`
        <button id="btn-${level.level_no}" onclick="loadWordsByLevels(${level.level_no})" class="btn bg-white text-[#422AD5] border-[#422AD5] hover:text-white hover:bg-[#4835c7] px-3">
            <i class="fa-solid fa-book-open"></i> Lesson-
            ${level.level_no}</button>
        
        `;
        levelContainer.append(div);
    }

}

loadLevels()
