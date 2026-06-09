import React, { useEffect, useState } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/12/comments')
      .then(response => response.json())
      .then(data => {
        setComments(data);
      })
      .catch(error => console.error(error));
  }, []);

  return (
    <section>
      <h2>Відгуки роботодавців</h2>
      <div id="reviews">
        {comments.map((comment) => (
          <div key={comment.id} className="review">
            <h4>{comment.name}</h4>
            <p>{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
