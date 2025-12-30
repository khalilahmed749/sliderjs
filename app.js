var galleryArray =[
    "https://plus.unsplash.com/premium_photo-1760028215121-0cb0f3b99fca?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1764826270914-f1d46d09cf3b?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1631040722546-baff9d207760?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
"https://images.unsplash.com/photo-1767081476096-350e18758625?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
"https://images.unsplash.com/photo-1763587239043-47e583ac0cb1?q=80&w=974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
]


var currentIndex=0

var imgShow =document.getElementById("imgShow")


var preButton =document.getElementById("pre2")
var nextButton=document.getElementById("next")

function nextBtn(){
    currentIndex=currentIndex+1;
    imgShow.src=galleryArray[currentIndex]
    if(currentIndex==4){
        nextButton.style.display="none"
    }
    if(currentIndex>0){
   preButton.style.display="inline"
    }

}
function preBtn(){
    currentIndex=currentIndex-1;
    imgShow.src=galleryArray[currentIndex]
    if(currentIndex<4){
        nextButton.style.display="inline"
    }
     if(currentIndex==0){
   preButton.style.display="none"
    }
}