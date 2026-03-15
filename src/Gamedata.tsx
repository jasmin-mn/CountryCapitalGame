import React from 'react';
import Game from './Game.tsx';

const data: Record<string, string> = {
  Iran: 'Teheran',
  Germany: 'Berlin',
  France: 'Paris',
};

 export const Gamedata = () => {
  return (
    <div>
      <Game data={data} />
    </div>
  );
};


