function blogpage(index){
    window.location.href = `article.html?index=${index}`;
}

fetch("../data/blog.json").then(response => response.json()).then(data => {
const articlecontainer = document.getElementById("blog");
if (articlecontainer) {
    const params = new URLSearchParams(window.location.search);
    const index = params.get("index");
    articlecontainer.innerHTML = `
    <h1 style = "font-size: 35px";>${data[index].title}</h1>
    <h2 style = "color : grey ; font-size: 30px";>${data[index].date}</h2>
    <p style = "font-size: 30px;">${data[index].content}</p>`}

const blogcontainer = document.getElementById("blogs");
if (blogcontainer){    
    for (let i = 0 ; i < data.length ; i ++){
        blogcontainer.innerHTML += `
            <div class="blogstart" style = "font-size: 20px">
            <p>${data[i].title}</p>
            <p style = "color : grey ;">${data[i].date}</p>
            <button onclick="blogpage(${i})">Open </button>
            </div>`
        }}
});