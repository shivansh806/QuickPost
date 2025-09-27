import React from 'react'
import './CreatePost.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {

  const navigate = useNavigate();

    function submitHandler(e){
       e.preventDefault();
       const imageUrl = document.getElementById('image-url').value;
       const caption = document.getElementById('caption').value;
       axios.post('http://localhost:3000/create-post',{
        imageUrl,
        caption
       })
       .then((res)=>{
           console.log(res.data)
           navigate('/')
       })
    }

  return (
    <main>
      <section className='createPost-section'>
        <div className="createPost">
          <form onSubmit={(e)=>{
            submitHandler(e)
          }}>
            <input type="text" placeholder='Enter image url' id = 'image-url'/>
            <input type="text" placeholder='Enter Caption'  id = 'caption'/>
            <button type='submit'
            >Create Post</button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default CreatePost