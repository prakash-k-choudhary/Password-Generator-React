# Password Generator

A modern and responsive Password Generator built using React and Tailwind CSS.

This project allows users to generate secure random passwords with customizable options such as password length, inclusion of numbers, and special characters. It also includes one-click copy functionality using the Clipboard API and React `useRef`.

---

## Features

* Generate random secure passwords
* Adjustable password length slider
* Include/exclude numbers
* Include/exclude special characters
* One-click copy to clipboard
* Responsive modern UI
* Smooth hover and transition effects
* Built with reusable React Hooks logic

---

## Concepts Used

* React Functional Components
* `useState`
* `useEffect`
* `useCallback`
* `useRef`
* Event Handling
* Dynamic Rendering
* Clipboard API
* Tailwind CSS Styling

---

## Main Logic

The password is generated dynamically based on user-selected options.

```jsx id="9bb1ow"
const [length, setLength] = useState(9);
const [numbersAllowed, setNumbersAllowed] = useState(false);
const [charactersAllowed, setCharactersAllowed] = useState(false);
```

The password updates automatically whenever the options change using `useEffect` and `useCallback`.

```jsx id="t3nsmk"
useEffect(passwordGenerator, [passwordGenerator]);
```

---

## Copy Functionality

The project uses React `useRef` to access the input field directly and copy the generated password to the clipboard.

```jsx id="7n1gpr"
const passwordRef = useRef(null);
```

```jsx id="tkl2x6"
window.navigator.clipboard.writeText(password);
```

---

## Tech Stack

* React
* JavaScript (ES6+)
* Tailwind CSS
* Vite

---

## Installation

Clone the repository:

```bash id="9ojm7v"
git clone https://github.com/your-username/password-generator.git
```

Move to project directory:

```bash id="8e95e0"
cd password-generator
```

Install dependencies:

```bash id="duf1mk"
npm install
```

Run the development server:

```bash id="u4bgvi"
npm run dev
```

---

## Future Improvements

* Password strength indicator
* Toast notification after copy
* Dark mode support
* Custom theme colors
* Save preferences using localStorage

---

## Author

Prakash Kumar Choudhary

GitHub: https://github.com/prakash-k-choudhary
