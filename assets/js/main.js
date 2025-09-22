function getData() {
    let myRequest = new XMLHttpRequest()
    myRequest.open("GET","https://jsonplaceholder.typicode.com/posts")
    myRequest.responseType = "json"
    myRequest.send()
    myRequest.onload = function() {
    let posts = myRequest.response;
    for (el of posts) {
        document.querySelector("div").innerHTML += `<h2>${el.title}</h2>
        <p>${el.body}</p>`
    }
    console.log(myRequest.response);
    
    }
}

getData()

function createUser() {
    let myRequest = new XMLHttpRequest()
    myRequest.open("POST","https://jsonplaceholder.typicode.com/users")
    myRequest.responseType = "json"
    let newUser = {
        "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
        "id":4,
        "title":"eum et est occaecati",
        "userId":1
    }
    myRequest.send(newUser)
    myRequest.onload = function() {
        console.log(myRequest.response);
        
    }
}


createUser()


function updateUser() {
    let myRequest = new XMLHttpRequest()
    myRequest.open("PUT","https://jsonplaceholder.typicode.com/posts/4")
    myRequest.responseType = "json"
    let updatedUser = {
        "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
        "id":4,
        "title":"eum et est occaecati",
        "userId":1
    }
    myRequest.send(updatedUser)
    myRequest.onload = function() {
        console.log(myRequest.response);
        
    }
}

updateUser()