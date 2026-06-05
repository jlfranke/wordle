import { useState } from "react";
import words from "an-array-of-english-words";

function App() {
  const [secretWord, setSecretWord] = useState(null);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState("new");

  function startGame() {
    setAttempts([]); // reset attempts;

    // Get new 5 letter word
    var fLWords = words.filter((w) => w.length == 5);
    var secWord = fLWords[Math.floor(Math.random() * fLWords.length)];

    // Set secret work
    setSecretWord(secWord.toLocaleLowerCase());

    // Start the game
    setStatus("in-progress");
  }

  function handleGuess() {
    setAttempts((attempts) => [...attempts, guess]);
    setGuess("");

    if (guess.toLocaleLowerCase() === secretWord) setStatus("won");

    if (attempts.length == 5) setStatus("lost");
  }

  return (
    <main className="h-dvh text-center">
      <header className="mb-5 mt-12">
        <h1 className="text-5xl">Wordle</h1>
        <p>Guess the 5-letter word in 6 tries.</p>
      </header>

      <div>
        <Attempts secretWord={secretWord} attempts={attempts} />

        {status === "in-progress" && (
          <>
            <input
              className="border border-solid mr-2.5"
              value={guess}
              maxLength={5}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleGuess();
                }
              }}
            />
            <Button onClick={handleGuess}>Submit</Button>
          </>
        )}
      </div>
      <div className="mb-2.5 text-3xl">
        {status === "won" && <p>You Won!!!!</p>}
        {status === "lost" && (
          <p>
            You Lose! The secret word was <b>{secretWord}</b>
          </p>
        )}
      </div>
      {(status === "new" || status === "won" || status === "lost") && (
        <Button onClick={startGame}>Start New Game</Button>
      )}
    </main>
  );
}

function Attempts({ secretWord, attempts }) {
  function checkLetter(letter, index) {
    console.log(letter, index);
    if (secretWord[index] == letter) return "bg-green-300";
    else if (secretWord.indexOf(letter) >= 0) return "bg-amber-300";
    else return "bg-red-300";
  }

  return (
    <div>
      {attempts.map((attempt) => {
        return (
          <div className="flex justify-center gap-1.5 mb-2.5">
            {[...attempt].map((char, index) => {
              return (
                <input
                  value={char}
                  className={`border border-solid h-12 w-12 text-2xl text-center ${checkLetter(char, index)}`}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function Button({ onClick, children }) {
  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default App;
