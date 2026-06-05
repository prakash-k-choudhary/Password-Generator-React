import React, { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [length, setLength] = useState(9);
  const [numbersAllowed, setNumbersAllowed] = useState(false);
  const [charactersAllowed, setCharactersAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (charactersAllowed) str += "`~|+-*)(^%$#@!&";
    if (numbersAllowed) str += "1234567890";

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numbersAllowed, charactersAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);

    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(passwordGenerator, [passwordGenerator]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-6 border border-white/60">

        <h1 className="text-center text-3xl font-bold text-slate-800 mb-2">
          Password Generator
        </h1>

        <p className="text-center text-sm text-slate-500 mb-6">
          Generate secure random passwords instantly
        </p>

        <div className="flex shadow-md rounded-xl overflow-hidden mb-6 border border-slate-200 bg-white">

          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            placeholder="Password"
            className="w-full px-4 py-3 outline-none text-slate-700 bg-white font-medium tracking-wide cursor-text"
          />

          <button
            onClick={copyPasswordToClipboard}
            className="bg-indigo-500 hover:bg-indigo-600 active:scale-102 transition-all text-white px-5 font-medium cursor-pointer"
          >
            Copy
          </button>

        </div>

        <div className="space-y-5">

          <div>
            <div className="flex justify-between mb-2 text-sm font-medium text-slate-700">
              <label>Password Length</label>
              <span>{length}</span>
            </div>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-full cursor-pointer accent-indigo-500"
              onChange={(e) => {
                setLength(Number(e.target.value));
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            <label className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-100 transition">

              <span className="text-sm font-medium text-slate-700">
                Include Numbers
              </span>

              <input
                type="checkbox"
                checked={numbersAllowed}
                onChange={() => {
                  setNumbersAllowed((prev) => !prev);
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

            </label>

            <label className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-100 transition">

              <span className="text-sm font-medium text-slate-700">
                Include Symbols
              </span>

              <input
                type="checkbox"
                checked={charactersAllowed}
                onChange={() => {
                  setCharactersAllowed((prev) => !prev);
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

            </label>

          </div>

        </div>

      </div>
    </div>
  );
};

export default App;