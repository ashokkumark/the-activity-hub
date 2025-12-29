export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;800&family=Bubblegum+Sans&display=swap');
  * { font-family: 'Baloo 2', cursive; }
  @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
  @keyframes wiggle { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
  @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }
  @keyframes popIn { 0% { transform: scale(0); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }
  @keyframes rotate { 0%, 100% { transform: rotate(-10deg) scale(1); } 50% { transform: rotate(10deg) scale(1.1); } }
  .bounce-icon { animation: bounce 2s infinite; }
  .wiggle-emoji { animation: wiggle 2s infinite ease-in-out; }
  .shake-anim { animation: shake 0.5s ease; }
  .pop-in { animation: popIn 0.5s ease; }
  .rotate-trophy { animation: rotate 2s ease-in-out infinite; }
`;
