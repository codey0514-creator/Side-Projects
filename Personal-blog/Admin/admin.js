let blogData = [];
const today = new Date();
const date = today.toISOString().slice(0, 10);   // "2026-12-11"
fetch("../Guest/blog.json").then(response => response.json()).then(data =>{
    blogData = data
    const articlecontainer = document.getElementById("blogs");
    if (articlecontainer){
        for (let i = 0 ; i < data.length ; i ++){
            articlecontainer.innerHTML += `
                <div class="blogstart" style = "font-size: 20px">
                <p>${data[i].title}</p>
                <button class = "textbtn" style="color : gray" onclick = "edit(${i})">Edit</button>
                <button class = "textbtn" style="color : gray">Delete</button>
                </div>
            `
        }
    }
    const edi = document.getElementById("foredit");
    if (edi){
        const params = new URLSearchParams(window.location.search);
        const index = Number(params.get("index"));
        edi.innerHTML = `
            <div class="blogstart">
            <p style="font-size: 30px;">Update Article</p>
            </div>
            <div class = "box" style="width: 600px;" contenteditable="true">
                ${blogData[index].title}
            </div>
            <div class="box" style=" width: 600px; height: 500px;" contenteditable="true">
                ${blogData[index].content}
            </div>
            <button id="edit" class="btn">Update</button>
        `
        const ed = document.getElementById("edit");
        if (ed){
            ed.addEventListener("click" , () =>
                {
                    alert("did it")
                    const params = new URLSearchParams(window.location.search);
                    const index = Number(params.get("index"));
                    const title = document.querySelectorAll(".box")[0].innerText;
                    const content = document.querySelectorAll(".box")[1].innerText;
                    blogData[index].title = title;
                    blogData[index].content = content;
                    blogData[index].date = date;
                }
            );
        }
    }
});
function edit(i){
     window.location.href = `edit.html?index=${i}`;
}
function New(){
    window.location.href = `new.html`;
}
const add = document.getElementById("addbtn");
if (add){
    add.addEventListener("click" , 
        () => {window.location.href = `new.html`;}
    );
}
const publish = document.getElementById("publish");
if (publish){
    publish.addEventListener("click" , function(){
        const title = document.querySelectorAll(".box")[0].innerText;
        const content = document.querySelectorAll(".box")[1].innerText;
        alert("Update button clicked!");
        blogData.push({
            title : title, content : content
        })
    })
}