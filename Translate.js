 async function textTranslate(){
var input = document.querySelector(".input_box textarea")
var box2 = document.querySelector(".translated_text p")

let text=input.value
var url=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${text}` ;
var  res=await fetch (url) ;
 var  data=await res.json () ;
var  result=data[0][0][0]
box2.innerHTML = result



}
