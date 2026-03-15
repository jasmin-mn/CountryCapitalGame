import React, { useState, useEffect } from 'react';
import './Game.scss'

type ButtonItem = {
  label: string;
  pairId: string;
};

type props = {
  data: Record<string, string>;
};

const Game: React.FC<props> = ({ data }) => {
  const [items, setitems] = useState<ButtonItem[]>([]);
  const [select, setselected] = useState<ButtonItem[]>([]);
  const [wrongchoose, setwrongchoose] = useState<string[]>([]);
  const [fail,setfail]=useState<number>(0)
  const [correct,setcorrect]=useState<number>(0)


  useEffect(() => {
    const buttons: ButtonItem[] = [];
    Object.keys(data).forEach((country) => {
      console.log(country);
      buttons.push({ label: country, pairId: country });
      buttons.push({ label: data[country], pairId: country });
      console.log(buttons);
    });

    setitems(random(buttons));
  }, [data]);

  if (!data) return <>Loading </>;
  const random = (array: ButtonItem[]) =>
    [...array].sort(() => Math.random() - 0.5);

  const handleClick = (item: ButtonItem) => {
    if (select.length === 0) {
      setselected([item]);
      return;
    }

    const first = select[0];
    const second = item;

    if (first.label === second.label) return;

    if (first.pairId === second.pairId) {
      setitems((prev) => prev.filter((btn) => btn.pairId !== first.pairId));
      setselected([]); // clear selected immediately
      setwrongchoose([]);
      setcorrect((prev)=>prev+1)
    } else {
      setwrongchoose([first.label, second.label]);
      setselected([first, second]);
      setfail((prev)=>prev+1)

      setTimeout(() => {
        setwrongchoose([]);
        setselected([]);
      }, 1000);
    }
  };

  const getBackground = (item: ButtonItem) => {
    if (wrongchoose.includes(item.label)) return 'red';
    if (select.some((s) => s.label === item.label)) return 'blue';
    return 'lightgray'; // default
  };

  return (
    <div className="game">
    <div className="buttons" >
      {items &&
        items.map((item) => (
          <button
            key={item.label}
            onClick={() => handleClick(item)}
            style={{ backgroundColor: getBackground(item) }}
          >
            {item.label}
          </button>
        ))}
    </div>
    <div className="result">

        <span className="correct">correct:{correct}</span>
        <span className="fail">Fail:{fail}</span>

        {items.length===0 &&(correct>fail?"You won":"You lost")}
    </div>
    </div>
  );
};

export default Game;
