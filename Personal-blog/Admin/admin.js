let blogData = [];
async function Delete(i){
    const response = await fetch("/api/articles" , {
        method: "DELETE",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({index : i})
    })
        if (response.ok) {
            location.reload();
        } else {
            alert("Delete failed");
        }
    }
fetch("/api/articles").then(response => response.json()).then(data =>{
    blogData = data
    const articlecontainer = document.getElementById("blogs");
    if (articlecontainer){
        for (let i = 0 ; i < data.length ; i ++){
            articlecontainer.innerHTML += `
                <div class="blogstart" style = "font-size: 20px">
                <p>${data[i].title}</p>
                <button class = "textbtn" style="color : gray" onclick = "edit(${i})">Edit</button>
                <button onclick = "Delete(${i})" class = "textbtn" style="color : gray">Delete</button>
                </div>
            `
        }
    }
    
    const edi = document.getElementById("foredit");
    if (edi){
        const params = new URLSearchParams(window.location.search);
        const index = Number(params.get("index"));
        edi.innerHTML = `
            <div class="blogstart" style="font-size: 25px; margin-left : 650px">Update Article</div>
            <input style="height: 100px;" type="text" id="title" class="box" value="${blogData[index].title}" required >
            <textarea id="content" class="box" rows="18" required >${blogData[index].content}</textarea>
            <input style="height: 100px;" type="date" id="date" class="box" value="${blogData[index].date}" required>
            <button id="edit" class="btn">Update</button>
        `
        const ed = document.getElementById("edit");
        if (ed){
            ed.addEventListener("click" , async function (e)
                {
                    alert("did it")
                    const params = new URLSearchParams(window.location.search);
                    const index = Number(params.get("index"));
                    const title = document.getElementById("title").value;
                    const content = document.getElementById("content").value;
                    const date = document.getElementById("date").value;
                    const response = await fetch("/api/articles" , {
                        method: "PUT",
                        headers: {"Content-Type": "application/json"},
                        body: JSON.stringify({
                            title: title,
                            content: content,
                            date: date,
                            index : index
                        })
                    })
                    if (response.ok){
                        window.location.href = "admin.html";
                    }
                    else {
                        alert("edit failed");
                    }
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
const log = document.getElementById("logged");
if (log){
    log.addEventListener("click" , async function (e){
        const name = document.getElementById("user").value;
        const password = document.getElementById("pass").value;
        alert("he checked it");
        const response = await fetch("/api/login" , {
            method : "POST" ,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                username : name,
                password : password,
            })
        })
        if (response.ok){
            window.location.href = "admin.html";
        }
        else {
            alert("Login failed")
        }
    })
}
const publish = document.getElementById("publish");
if (publish){
    publish.addEventListener("click" , async function (e){
        const title = document.getElementById("title").value;
        const content = document.getElementById("content").value;
        const date = document.getElementById("date").value;
        alert("Update button clicked!");
        const response = await fetch("/api/articles" , {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: title,
                content: content,
                date: date
            })
        })
        if (response.ok){
            window.location.href = "admin.html";
        }
        else {
            alert("Update failed")
        }
    })
}