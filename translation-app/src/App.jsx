import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("te");
  const [translatedText, setTranslatedText] = useState("");

  const translateText = async () => {
    if (!text) {
      alert("Please enter some text");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/translate",
        
        {
          text: text,
          target: language,
        }
      );

      setTranslatedText(response.data.translatedText);
    } catch (error) {
      alert(error.message);
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h1>🌍 Language Translation Tool</h1>
      <textarea
  rows="6"
  cols="60"
  placeholder="Enter text here..."
  value={text}
  onChange={(e) => setText(e.target.value)}
></textarea>

<br /><br />

<select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  <option value="te">Telugu</option>
  <option value="hi">Hindi</option>
  <option value="ta">Tamil</option>
  <option value="ml">Malayalam</option>
</select>

<br /><br />

<button onClick={translateText}>
  Translate
</button>

<h2>Translation Text:</h2>

<p>{translatedText}</p>

</div>
  );
}

export default App;