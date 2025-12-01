import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");
  const [isNewNumber, setIsNewNumber] = useState(true);
  const [theme, setTheme] = useState("light");

  const handleNumber = (num) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleOperator = (op) => {
    setEquation(display + op);
    setIsNewNumber(true);
  };

  const handleEquals = () => {
    try {
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation("");
      setIsNewNumber(true);
    } catch (error) {
      setDisplay("Error");
      setEquation("");
      setIsNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation("");
    setIsNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
      setIsNewNumber(true);
    }
  };

  const handleDecimal = () => {
    if (!display.includes(".")) {
      setDisplay(display + ".");
      setIsNewNumber(false);
    }
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const handleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const Button = ({ value, onClick, className = "", span = false }) => (
    <button
      onClick={onClick}
      className={`
        calc-btn ${className} ${span ? "col-span-2" : ""}
        transform transition-all duration-300 ease-out
        hover:scale-110 hover:shadow-2xl active:scale-95
        rounded-3xl font-bold text-lg sm:text-xl
        h-14 sm:h-16
        ${theme === "dark" ? "hover:brightness-125" : "hover:brightness-90"}
        shadow-lg
      `}
    >
      {value}
    </button>
  );

  return (
    <div
      className={`
        min-h-screen flex items-center justify-center p-4
        transition-colors duration-500
        ${
          theme === "dark"
            ? "bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950"
            : "bg-gradient-to-br from-cyan-50 via-blue-100 to-indigo-100"
        }
      `}
    >
      <div
        className={`
          w-full max-w-md sm:max-w-lg
          transition-all duration-500
          ${
            theme === "dark"
              ? "bg-gradient-to-br from-gray-900 to-gray-800 shadow-2xl shadow-blue-500/30"
              : "bg-gradient-to-br from-white to-gray-50 shadow-2xl shadow-indigo-200/50"
          }
          backdrop-blur-lg rounded-[2.5rem] 
          p-6 sm:p-8 border 
          ${theme === "dark" ? "border-gray-700/50" : "border-white/50"}
        `}
      >
        {/* Theme Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleTheme}
            className={`
              p-3 rounded-full transition-all duration-300 
              flex items-center justify-center shadow-md
              ${
                theme === "dark"
                  ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }
            `}
          >
            {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
          </button>
        </div>

        {/* Display */}
        <div
          className={`
            mb-6 p-8 rounded-3xl transition-all duration-300
            ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-950 to-gray-900 border-2 border-blue-500/30 shadow-inner shadow-blue-500/20"
                : "bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-indigo-200/50 shadow-inner"
            }
          `}
        >
          <div
            className={`
              text-base mb-3 h-7 transition-colors duration-300 font-medium
              ${theme === "dark" ? "text-blue-400" : "text-indigo-600"}
            `}
          >
            {equation || "\u00A0"}
          </div>
          <div
            className={`
              text-5xl font-bold text-right break-all transition-colors duration-300
              ${theme === "dark" ? "text-white" : "text-gray-900"}
            `}
          >
            {display}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-4">
          <Button
            value="AC"
            onClick={handleClear}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-red-600 to-red-700 text-white hover:from-red-500 hover:to-red-600"
                : "bg-gradient-to-br from-red-500 to-red-600 text-white hover:from-red-400 hover:to-red-500"
            }
          />
          <Button
            value="⌫"
            onClick={handleBackspace}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-gray-700 to-gray-800 text-gray-100 hover:from-gray-600 hover:to-gray-700"
                : "bg-gradient-to-br from-gray-300 to-gray-400 text-gray-800 hover:from-gray-200 hover:to-gray-300"
            }
          />
          <Button
            value="%"
            onClick={handlePercent}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-gray-700 to-gray-800 text-gray-100 hover:from-gray-600 hover:to-gray-700"
                : "bg-gradient-to-br from-gray-300 to-gray-400 text-gray-800 hover:from-gray-200 hover:to-gray-300"
            }
          />
          <Button
            value="÷"
            onClick={() => handleOperator("/")}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
            }
          />

          {/* Numbers Row */}
          {["7", "8", "9"].map((num) => (
            <Button
              key={num}
              value={num}
              onClick={() => handleNumber(num)}
              className={
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                  : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
              }
            />
          ))}
          <Button
            value="×"
            onClick={() => handleOperator("*")}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
            }
          />

          {["4", "5", "6"].map((num) => (
            <Button
              key={num}
              value={num}
              onClick={() => handleNumber(num)}
              className={
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                  : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
              }
            />
          ))}
          <Button
            value="−"
            onClick={() => handleOperator("-")}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
            }
          />

          {["1", "2", "3"].map((num) => (
            <Button
              key={num}
              value={num}
              onClick={() => handleNumber(num)}
              className={
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                  : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
              }
            />
          ))}
          <Button
            value="+"
            onClick={() => handleOperator("+")}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
            }
          />

          <Button
            value="±"
            onClick={handleSign}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
            }
          />
          <Button
            value="0"
            onClick={() => handleNumber("0")}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
            }
          />
          <Button
            value="."
            onClick={handleDecimal}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700"
                : "bg-gradient-to-br from-white to-gray-100 text-gray-900 hover:from-gray-50 hover:to-white border-2 border-gray-200"
            }
          />
          <Button
            value="="
            onClick={handleEquals}
            className={
              theme === "dark"
                ? "bg-gradient-to-br from-purple-600 via-pink-600 to-red-500 text-white hover:from-purple-500 hover:via-pink-500 hover:to-red-400 shadow-xl shadow-pink-500/30"
                : "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 shadow-xl shadow-purple-500/30"
            }
          />
        </div>
      </div>
    </div>
  );
}
