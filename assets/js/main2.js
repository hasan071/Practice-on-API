let url = `https://jsonplaceholder.typicode.com/posts`
let array = []
fetch( url, { method: `GET`} )
.then( R => R.json() )
.then( (res) => {
    console.log(res)
    let users = res 
    for (const user of users) {
        if ( array.includes(user.userId)){
            continue
        } else {
            array.push(user.userId)
        }
    }
    
    return array;
}
)
.then( data => {
    for (const id of data) {
        document.querySelector(".left").innerHTML += `
            <div class="users" id="${id}">
                <img src="../../assets/image/avatar-03.jpg" alt="">
                <h2>User ${id}</h2>
            </div>`
    }    
    return data;
})
.then( posts => {
    document.querySelectorAll(".users").forEach( (el) => {
        el.addEventListener( "click" , () => {
            document.querySelector(".data").innerHTML = ""
            fetch(`${url}?userId=${el.id}`, {method: "GET"})
            .then(R => R.json())
            .then( res => {
                let posts = res
                for (const post of posts) {
                    document.querySelector(".data").innerHTML += `
                    <div class="post">
                        <h2>${post.title}</h2>
                        <hr>
                        <p>${post.body}</p>
                    </div>`
                }
            })
        })
    })
})