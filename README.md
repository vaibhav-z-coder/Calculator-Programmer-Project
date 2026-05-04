# 🧮 Simple Calculator Web App

A clean and responsive **Calculator Web Application** built using **HTML, CSS, and JavaScript**.
This project performs basic arithmetic operations with a smooth UI and interactive buttons.

---

## 🚀 Features

* ➕ Addition
* ➖ Subtraction
* ✖️ Multiplication
* ➗ Division
* 🔢 Real-time display update
* 🧹 Clear screen functionality
* ⚡ Instant calculation using `=`
* 🎨 Responsive and modern UI

---

## 📂 Project Structure

```
📁 calculator-project
│── index.html      # Main HTML structure
│── style.css       # Styling (if separated)
│── script.js       # Logic for calculator
```

---

## 🛠️ Technologies Used

* **HTML5** → Structure
* **CSS3** → Styling & layout
* **JavaScript (Vanilla JS)** → Functionality

---

## ⚙️ How It Works

* Button clicks trigger JavaScript functions
* Values are appended to the display using:

```js
display.innerHTML += value;
```

* Expression is evaluated using:

```js
eval(display.innerHTML);
```

* Display resets using:

```js
display.innerHTML = '0';
```

---

## 📸 Preview

<img width="400" alt="Calculator UI" src="https://via.placeholder.com/400x300?text=Calculator+Preview">

---

## 💡 Key Learning

* DOM Manipulation
* Event Handling
* String concatenation in UI
* Basic expression evaluation

---

## ⚠️ Note

* `eval()` is used for simplicity but is **not recommended for production** due to security risks.
* Can be improved by implementing a custom parser.

---

## 🔥 Future Improvements

* ⌨️ Keyboard support
* ⬅️ Backspace button
* 🧠 Replace `eval()` with safe logic
* 🌙 Dark/Light mode toggle
* 📱 Better mobile responsiveness

---

## 🏁 How to Run

1. Clone the repository:

```bash
git clone https://github.com/your-username/calculator-project.git
```

2. Open `index.html` in your browser

---

## 🤝 Contributing

Feel free to fork this project and improve it 🚀

---

## 📜 License

This project is open-source and free to use.

---

## 👨‍💻 Author

**Vaibhav Singh**

---
