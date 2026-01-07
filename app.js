const { useState } = React;

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [newNum, setNewNum] = useState(true);

  const handleNum = (n) => {
    if (newNum) {
      setDisplay(n);
      setEquation(equation + n);
      setNewNum(false);
    } else {
      setDisplay(display === '0' ? n : display + n);
      setEquation(equation + n);
    }
  };

  const handleOp = (o) => {
    const curr = parseFloat(display);
    if (prev === null) {
      setPrev(curr);
      setEquation(display + ' ' + o + ' ');
    } else if (op) {
      const result = calc(prev, curr, op);
      setDisplay(String(result));
      setPrev(result);
      setEquation(equation + ' ' + o + ' ');
    }
    setOp(o);
    setNewNum(true);
  };

  const calc = (a, b, operation) => {
    switch (operation) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleEq = () => {
    if (op && prev !== null) {
      const curr = parseFloat(display);
      const result = calc(prev, curr, op);
      setDisplay(String(result));
      setEquation(equation + ' = ' + result);
      setPrev(null);
      setOp(null);
      setNewNum(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setPrev(null);
    setOp(null);
    setNewNum(true);
  };

  const handleDec = () => {
    if (newNum) {
      setDisplay('0.');
      setEquation(equation + '0.');
      setNewNum(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
      setEquation(equation + '.');
    }
  };

  const handleSign = () => {
    const newValue = String(parseFloat(display) * -1);
    setDisplay(newValue);
    setEquation(newValue);
  };

  const handlePercent = () => {
    const newValue = String(parseFloat(display) / 100);
    setDisplay(newValue);
    setEquation(equation + '%');
  };

  const Btn = ({ children, onClick, className = '' }) => (
    <button
      onClick={onClick}
      className={`h-16 text-xl font-semibold rounded-xl transition-all duration-200 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-slate-900 to-purple-900 p-4">
      <div className="bg-gradient-to-br from-slate-950 to-slate-900 rounded-3xl shadow-2xl p-8 w-full max-w-sm border border-slate-700">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 mb-6 min-h-[100px] flex flex-col justify-center border border-slate-700 shadow-inner">
          <div className="text-slate-400 text-lg font-light mb-1 truncate h-6">{equation || '\u00A0'}</div>
          <div className="text-white text-5xl font-light truncate">{display}</div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <Btn onClick={handleClear} className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white shadow-lg">AC</Btn>
          <Btn onClick={handleSign} className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white shadow-lg">+/-</Btn>
          <Btn onClick={handlePercent} className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white shadow-lg">%</Btn>
          <Btn onClick={() => handleOp('÷')} className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg">÷</Btn>
          
          <Btn onClick={() => handleNum('7')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">7</Btn>
          <Btn onClick={() => handleNum('8')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">8</Btn>
          <Btn onClick={() => handleNum('9')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">9</Btn>
          <Btn onClick={() => handleOp('×')} className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg">×</Btn>
          
          <Btn onClick={() => handleNum('4')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">4</Btn>
          <Btn onClick={() => handleNum('5')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">5</Btn>
          <Btn onClick={() => handleNum('6')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">6</Btn>
          <Btn onClick={() => handleOp('-')} className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg">-</Btn>
          
          <Btn onClick={() => handleNum('1')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">1</Btn>
          <Btn onClick={() => handleNum('2')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">2</Btn>
          <Btn onClick={() => handleNum('3')} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">3</Btn>
          <Btn onClick={() => handleOp('+')} className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg">+</Btn>
          
          <Btn onClick={() => handleNum('0')} className="col-span-2 bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">0</Btn>
          <Btn onClick={handleDec} className="bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg">.</Btn>
          <Btn onClick={handleEq} className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg">=</Btn>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-slate-300 text-sm font-medium">Created by</p>
        <p className="text-white text-lg font-semibold mt-1">Muhammad Abubakkar</p>
      </div>
    </div>
  );
}

ReactDOM.render(<Calculator />, document.getElementById('root'));
