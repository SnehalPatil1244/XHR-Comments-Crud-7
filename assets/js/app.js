const cl = console.log;

const commentForm = document.getElementById('commentForm')
const fullnamecontrol = document.getElementById('fullname')
const usernamecontrol = document.getElementById('username')
const commentcontrol = document.getElementById('comment')
const likescontrol = document.getElementById('likes')
const addcommentbtn = document.getElementById('addcommentbtn')
const updatecommentbtn = document.getElementById('updatecommentbtn')
const commentContainer = document.getElementById('commentContainer')
const spinner = document.getElementById('spinner')


const BASE_URL = `https://dummyjson.com`
const COMMENTS_URL = `https://dummyjson.com/comments`

function snackbar(Msg, icon) {
    Swal.fire({
        title: Msg,
        icon: icon,
        timer: 3000
    })
}

//read

function createcomments(arr) {
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `<div class="col-md-4 mb-4" id="${arr[i].id}">
         <div class="card shadow comment-card h-100">
          <div class="card-body">
           <h5>${arr[i].user.fullName}</h5>
            <p class="text-muted">@${arr[i].user.username}</p>
             <p>${arr[i].body}</p>
              <hr>
               <p>👍 Likes : ${arr[i].likes}</p>
               </div>

                <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                         </div>
               
                </div>
                 </div>`
    }
    commentContainer.innerHTML = result;

}


function fetchBlog() {
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('GET', COMMENTS_URL, true)
    xhr.send(null)
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let commentArr = JSON.parse(xhr.response)
            createcomments(commentArr.comments)

            spinner.classList.add('d-none')

        } else {
            spinner.classList.add('d-none')
            snackbar(`Something Went Wrong !!!`, 'error')
        }
    }
}

fetchBlog()

//create


function oncommentsubmit(eve) {
    eve.preventDefault()

    const Comment_obj = {
        fullName: fullnamecontrol.value,
        username: usernamecontrol.value,
        body: commentcontrol.value,
        postId: 242,
        likes: Number(likescontrol.value),
        userId: 105
    };

    commentForm.reset()

    spinner.classList.remove('d-none');
    let COMMENT_URL = `${COMMENTS_URL}/add`;
    let xhr = new XMLHttpRequest();
    xhr.open('POST', COMMENT_URL, true);
    xhr.setRequestHeader("Content-Type", "application/json")
    xhr.send(JSON.stringify(Comment_obj));
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)
            let col = document.createElement('div')
            col.className = 'col-md-4 mb-4'
            col.id = res.id
            col.innerHTML = ` 
                 <div class="card shadow comment-card h-100">
          <div class="card-body">
           <h5>${Comment_obj.fullName}</h5>
            <p class="text-muted">@${Comment_obj.username}</p>
             <p>${Comment_obj.body}</p>
              <hr>
               <p>👍 Likes : ${Comment_obj.likes}</p>
               </div>

                <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                         </div>
               
                </div>`

            commentContainer.prepend(col);
            spinner.classList.add('d-none')
            snackbar(`The New Comment With Id ${res.id} Is Added Successfully !!`, 'success')
        } else {
            spinner.classList.add('d-none')
            snackbar(`something went wrong!!!`, 'error')
        }
    }

}


//EDIT

function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/comments/${EDIT_ID}`

    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('GET', EDIT_URL, true)
    xhr.send(null)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let Comment_obj = JSON.parse(xhr.response)
            cl(Comment_obj);

            fullnamecontrol.value = Comment_obj.user.fullName
            usernamecontrol.value = Comment_obj.user.username
            commentcontrol.value = Comment_obj.body
            likescontrol.value = Comment_obj.likes

            updatecommentbtn.classList.remove('d-none')
            addcommentbtn.classList.add('d-none')

            spinner.classList.add('d-none')
            snackbar(`The Comment With id ${EDIT_ID} is Patched Successfully !!!`, 'success')
        } else {
            spinner.classList.add('d-none')
            snackbar(`Something Went Wrong !!`, 'error')
        }
    }
}

function oncommentupdate(ele) {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATED_OBJ = {
        fullName: fullnamecontrol.value,
        username: usernamecontrol.value,
        body: commentcontrol.value,
        likes: likescontrol.value

    }
    let UPDATED_URL = `${BASE_URL}/comments/${UPDATE_ID}`
    let xhr = new XMLHttpRequest()
    xhr.open('PATCH', UPDATED_URL, true)
    xhr.send(JSON.stringify(UPDATED_OBJ))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)

            commentForm.reset()
            let col = document.getElementById(UPDATE_ID)
            col.innerHTML = `
             <div class="card shadow comment-card h-100">
          <div class="card-body">
           <h5>${UPDATED_OBJ.fullName}</h5>
            <p class="text-muted">@${UPDATED_OBJ.username}</p>
             <p>${UPDATED_OBJ.body}</p>
              <hr>
               <p>👍 Likes : ${UPDATED_OBJ.likes}</p>
               </div>

                <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                         </div>
               
                </div>`
            updatecommentbtn.classList.add('d-none')
            addcommentbtn.classList.remove('d-none')

            spinner.classList.add('d-none')
            snackbar(`The New comment With id ${UPDATE_ID} is Updated Successfully !!!`, 'success')


        } else {
            spinner.classList.add('d-none')

        }
    }
}


function onRemove(ele) {
    Swal.fire({
        title: "Do you want to Remove This?",
        showCancelButton: true,
        confirmButtonText: "Remove",
    }).then((result) => {
        if (result.isConfirmed) {
            let REMOVE_ID = ele.closest('.col-md-4').id
            let REMOVE_URL = `${BASE_URL}/comments/${REMOVE_ID}`

            spinner.classList.remove('d-none')

            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', REMOVE_URL, true)
            xhr.send(null)
            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status <= 299) {
                    ele.closest('.col-md-4').remove()

                    snackbar(`The comment with id ${REMOVE_ID} is Remove Successfully !!!`, 'success')
                    spinner.classList.add('d-none')
                } else {
                    snackbar('something Went Wrong!!!', 'error')
                    spinner.classList.add('d-none')

                }
            }
        }
    })
}

commentForm.addEventListener('submit', oncommentsubmit)
updatecommentbtn.addEventListener('click', oncommentupdate)


