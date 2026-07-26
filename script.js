const input = document.getElementById("input");
const send = document.getElementById("send");
const messages = document.getElementById("messages");
const newChat = document.getElementById("newChat");

send.addEventListener("click", sendMessage);
input.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        sendMessage();
    }
});

function sendMessage(){

    let text = input.value.trim();

    if(text==="") return;

    addMessage(text,"user");

    input.value="";

    setTimeout(()=>{
        let reply = getReply(text);
        addMessage(reply,"bot");
    },500);
}

function addMessage(text,type){

    const div=document.createElement("div");
    div.className="message "+type;
    div.innerHTML=text;

    messages.appendChild(div);

    messages.scrollTop=messages.scrollHeight;
}

function getReply(msg){

    msg=msg.toLowerCase();

    if(msg.includes("hello"))
        return "Hello! 👋";

    if(msg.includes("how are you"))
        return "I'm doing great!";

    if(msg.includes("name"))
        return "I'm Advanced AI.";

    if(msg.includes("bye"))
        return " you can come again to ask me anything Goodbye! 👋";

    return "You said: " + msg;
}

newChat.onclick=function(){
    messages.innerHTML='<div class="bot message">👋 New chat started.</div>';
}