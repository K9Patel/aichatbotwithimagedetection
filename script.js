let prompt=document.querySelector("#prompt");
let submit = document.querySelector("#submit");
let chatcontainer=document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let inputimage = document.querySelector("#image input");
let image = document.querySelector("#image img");

const apiurl= "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBspokdhNHv4Q5llHYAN_N3ZXEPbac_fW0";

let user={
    message:null,
    file:{
        mime_type:null,
        data:null,
    }
}
async function generateresponse(aiChatBox) {
    
    let text=aiChatBox.querySelector(".ai-chat-area");



let requestoption ={
    method : "POST",
    headers :{'Content-Type' : 'application/json'},
    body:JSON.stringify({    
        "contents": [
      {
        "parts": [
          {
            "text": user.message
          },
          (user.file.data?[{"inline_data": user.file }]:[])
        ]
      }
    ]

    })
}
try{
    let response= await fetch(apiurl,requestoption);
    let data = await response.json();
    console.log(data);
    let  apiresponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim();
    console.log(apiresponse);
    text.innerHTML=apiresponse;
   chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"});
}
catch(e)
{
    console.log(e);
}

finally{
     chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"});
     image.src= `image_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.png`;
    image.classList.remove("choose");
    user.file={}; 
}
}

function createchatbox(html,classes)
{
    let div=document.createElement("div");
    div.innerHTML=html;

    div.classList.add(classes);
    return div;
}



function handlechatresponse(usermessage)
{
    user.message=usermessage;
    let html = ` <img src="userimage.png" alt="" id="userimage" width="50px">
        <div class="user-chat-area">
           ${user.message}
           ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" >` : ""}
        </div>`
        prompt.value="";
        let userchatbox = createchatbox(html,"user-chat-box");
        chatcontainer.appendChild(userchatbox);
        chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"});

    setTimeout(()=>{
        let html=`  <img src="aiimage.png" alt="aiimage" id="aiimage" width="50px">
                <div class="ai-chat-area">
            <img src="load-38_256-ezgif.com-reverse.webp" alt="" class="load" width="50px">
                </div>`
        let aiChatBox= createchatbox(html,"ai-chat-box");
        chatcontainer.appendChild(aiChatBox); 
        generateresponse(aiChatBox);
        

    },600)

}
prompt.addEventListener("keydown",(e)=>{
   if(e.key=="Enter")
   {
        handlechatresponse(prompt.value);
   }
})

submit.addEventListener("click",()=>{
    handlechatresponse(prompt.value);
})

inputimage.addEventListener("change",()=>{
    const file = inputimage.files[0];
    if(!file) return;
    let reader = new FileReader();
    reader.onload=(e)=>{
         let base64string = e.target.result.split(",")[1]
         user.file={
           mime_type:file.type,
            data:base64string
         }
        console.log(e);
         image.src= e.target.result;
         image.classList.add("choose");
    }
   
    reader.readAsDataURL(file);
})


imagebtn.addEventListener("click",()=>{
    imagebtn.querySelector("input").click();
})


//AIzaSyBspokdhNHv4Q5llHYAN_N3ZXEPbac_fW0