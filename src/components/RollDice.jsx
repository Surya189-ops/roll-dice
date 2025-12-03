import styled from 'styled-components';

export const RollDice=({dice,setDice,updateScore,setIsToggle,isToggle,setError})=>{
  
  const randomGenerator=(min,max)=>{
    return Math.floor(Math.random()*(max-min+1)+min);

  }
  const updateDice=()=>{
    const newValue=randomGenerator(1,6);
    setDice(newValue);
    return newValue;
  }

  const handleClick=()=>{
    if(isToggle===null){
       setError("You haven't selected any number");
    }
    else{
      const rolled=updateDice();
      updateScore(rolled);
      setIsToggle(null);
  
    }
    
  }

  return(
    <DiceContainer>
      <div className="image-div" onClick={handleClick}>
        <img src={`/images/dice_${dice}.png`}/>
      </div>
      <p>Click on Dice to roll</p>

    </DiceContainer>

  );

};

const DiceContainer=styled.div`
  margin-top:48px;
  display:flex;
  flex-direction:column;
  align-items:center;

  p{
   font-size:24px;
   font-weight:500;
  }

`