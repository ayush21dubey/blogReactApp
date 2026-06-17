import React from 'react'

const App = () => {
  return (
    <>
    <div>AI Blog</div>
    {/*  create a list for AI blogs topic */}
    <ol>
      <li>RAG</li>
      <li>LLM</li>
      <li>NLP</li>
      <li></li>
    </ol>
    <form action="">
      <label htmlFor="name">Name</label>
      <input type="text" id="name" name="name" />
      <br />
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" />
      <br />
      <label htmlFor="message">Message:</label>
      <textarea name="message" id="message"></textarea>
      <button type='submit'>SUBMIT</button>
    </form>
    </>
  )
}

export default App