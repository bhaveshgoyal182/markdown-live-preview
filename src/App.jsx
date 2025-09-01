import { useEffect, useState } from 'react'
import './App.css'
import { marked } from 'marked';

function App() {
  const [markdown, setMarkdown] = useState('');
  const [theme, setTheme] = useState('dark');

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  }

  // use MatchMedia with prefers-color-scheme as the query string
  // based on true/false returned on matches call function update the setTheme function
  // listen for the prefers-color-scheme
  // add an event on top of this and check the update
  // need to patch prefers-color-scheme on initial load of the page so the useEffect on every render will be a good function

  useEffect(()=> {
    const userPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");
    const favicon = document.getElementById('favicon');
    const handleUserPrefChange = () => {
      if(userPrefersDark.matches) {
        favicon.href = '/public/dark.png';
        setTheme('dark');
      } else {
        favicon.href = '/public/light.png';
        setTheme('light');
      }
    }
    userPrefersDark.addEventListener('change', handleUserPrefChange);
    return () => { userPrefersDark.removeEventListener('change', handleUserPrefChange)};
  },[])

  const getMarkdownText = () => {
    return {__html : marked.parse(markdown)};
  }
  return (
    <div className={`container ${theme}`}>
      <div className={`editor-container ${theme}`}>
        <h2>Markdown Input</h2>
        <textarea placeholder='Enter your Write Markdown here...' className={`markdown-input ${theme}`} value={markdown} onChange={handleChange}/>
      </div>
      <div className={`preview-container ${theme}`}>
        <h2>Live Preview</h2>
        <div className={`markdown-preview ${theme}`} dangerouslySetInnerHTML={getMarkdownText()}></div>
      </div>
      <button className={`theme-toggle-btn ${theme}`} onClick={() => setTheme(prev => prev === 'light'? 'dark' : 'light')}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

    </div>
  )
}

export default App
