import React, { use, useState } from 'react'
import './home.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useEffect } from 'react'

const Home = () => {

    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then(res => {
                setPosts(res.data.post)
            })
    })

    const navigate = useNavigate()
    return (
        <main>
            <section >
                <header>
                    <button
                        onClick={() => {
                            navigate('/createPost')
                        }}
                    >
                        Create Post
                    </button>
                </header>
                <div className="posts">
                    {
                        posts.map((post,idx) => {
                            return <div key={idx} className="post">
                                <img src={post.imageUrl} alt="" />
                                <p>{post.caption}</p>
                                <button>
                                    like : {post.likeCount}
                                </button>
                            </div>
                        })
                    }
                </div>
            </section>
        </main>
    )
}

export default Home