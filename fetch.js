// fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => response.json())
//       .then(json => console.log(json))


// const loaduser = () =>{
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }

// const loadcoments = () =>{
//     fetch('https://jsonplaceholder.typicode.com/comments')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }

// const loaduSer = () =>{
//     fetch('https://jsonplaceholder.typicode.com/albums')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }

// const loadusEr = () =>{
//     fetch('https://jsonplaceholder.typicode.com/photos')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }

// const loaduseR = () =>{
//     fetch('https://jsonplaceholder.typicode.com/todos')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }

// const loAduser = () =>{
//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }


const loaduser = () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => showUsers(data));
}

const showUsers = (users) => {
    console.log("users", users);
    const userContainer = document.getElementById('users');

    for (const user of users) {
        const li = document.createElement('li');
        li.innerText = `Id:${user.id} 
        Name :${user.name} 
        UserName:${user.username}  
        email:${user.email}`;
        userContainer.appendChild(li);
    }
}





const loAduser = () => {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(data => showpost(data));
}

const showpost = (users) => {
    console.log("users", users);
const userArray = users.slice(0, 50);
console.log('user array', userArray)
    const userContainer = document.getElementById('users');

    for (const user of userArray) {
        const li = document.createElement('li');

        li.innerText = `Id:${user.id} 
        TItle :${user.title}
        Body:${user.body}`;
        userContainer.appendChild(li);
    }
}


