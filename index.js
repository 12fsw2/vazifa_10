// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch(error => console.log(error))

// function renderPosts(data) {
    
//     for (const element of data) {
//       let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.title}</h4>
//         <p>${element.body}</p>
//       </li>
//       `

//       elBox.insertAdjacentHTML("beforeend", html )
//     }
// }
   


// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/comments")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch(error => console.log(error))

// function renderPosts(data) {
    
//     for (const element of data) {
//       let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.name}</h4>
//         <p>${element.email}</p>
//         <p>${element.body}</p>
//       </li>
//       `

//       elBox.insertAdjacentHTML("beforeend", html )
//     }
// }


// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/albums")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch(error => console.log(error))

// function renderPosts(data) {
    
//     for (const element of data) {
//       let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.title}</h4>
//       </li>
//       `

//       elBox.insertAdjacentHTML("beforeend", html )
//     }
// }




// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/photos")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch(error => console.log(error))

// function renderPosts(data) {
    
//     for (const element of data) {
//       let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.title}</h4>
        
//         <img src="${element.thumbnailUrl}" width="150">

//         <a href="${element.url}" target="_blank">Katta rasm</a>
//       </li>
//       `
//       elBox.insertAdjacentHTML("beforeend", html )
//     }
// }


    


// const elBox = document.querySelector(".box")

// fetch("https://jsonplaceholder.typicode.com/todos")
// .then((res) => res.json())
// .then((data) => renderPosts(data))
// .catch(error => console.log(error))

// function renderPosts(data) {
    
//     for (const element of data) {
//       let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.title}</h4>
//         <p>${element.completed}</p>
       
//       </li>
//       `

//       elBox.insertAdjacentHTML("beforeend", html )
//     }
// }



// const elBox = document.querySelector(".box");

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then(res => res.json())
//   .then(data => renderUsers(data))
//   .catch(error => console.log(error));

// function renderUsers(data) {
//   elBox.innerHTML = "";

//   for (const element of data) {
//     let html = `
//       <li class="bg-secondary-subtle p-3 rounded w-25">
//         <h4>${element.name}</h4>
//         <p><b>Username:</b>${element.username}</p>
//         <p><b>Email:</b>${element.email}</p>
//         <p><b>City:</b>${element.address.city}</p>
//         <p><b>Phone:</b>${element.phone}</p>
//         <p>
//           <b>Website:</b>
//           <a href="https://${element.website}" target="_blank">
//             ${element.website}
//           </a>
//         </p>
//         <p><b>Company:</b> ${element.company.name}</p>
//       </li>
//       `
//     ;

//     elBox.insertAdjacentHTML("beforeend", html);
//   }
// }
