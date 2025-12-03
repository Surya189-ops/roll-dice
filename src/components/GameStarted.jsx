import styled from 'styled-components';
import { useState } from 'react';
import { RollDice } from './RollDice'
import { SelectNumber } from './SelectNumber';
import { Button, Outline } from './styled/Button';

export const GameStarted = () => {
  const [isToggle, setIsToggle] = useState(null);

  const [dice,setDice]=useState(1);

  const [score, setScore]=useState(0);

  const [error,setError]=useState("");

  const [isShow,setIsShow]=useState(false);

  const toggle = (value) => {
    setIsToggle(value);
    setError("");
  }

  const updateScore=(rolledValue)=>{
    if(rolledValue===isToggle){
      setScore((prev)=>prev+rolledValue);
    }
    else{
      setScore((prev)=>prev-2);
    }
  }

  const resetScore=()=>{
    setScore(0);
  }

  const showRules=()=>{
    setIsShow((prev)=>!prev);
  }

  return (
    <>

    
      <HeaderContainer>

        <ScoreContainer>
          <h1>{score}</h1>
          <p>Total Score</p>
        </ScoreContainer>
        <SelectNumber toggle={toggle} isToggle={isToggle} error={error}/>

      </HeaderContainer>

      <RollDice dice={dice} setDice={setDice} updateScore={updateScore} setIsToggle={setIsToggle} isToggle={isToggle} setError={setError}/>

      <FooterContainer>
        <Outline onClick={resetScore}>Reset Score</Outline>
        <Button onClick={showRules}>{isShow?"Hide":"Show"} Rules</Button>

        {isShow && <Rules>
          <h1>How to play dice game</h1>
          <div>
            <div>Select any number</div>
            <div>Click an dice image</div>
            <div>after click on dice if selected number is equal to dice number you will get same point as number</div>
            <div>if you get wrong guess then 2 points will be deducted</div>
          </div>
        </Rules>}
      </FooterContainer>
   
      
      
    </>
  );
}

const HeaderContainer = styled.div`
  display:flex;
  align-items:center;
  justify-content:space-between;
  max-width:1180px;
  margin:0 auto;
  height:151px;

`

const ScoreContainer = styled.div`
 display:flex;
 flex-direction:column;
 width:135px;
 align-items:center;
 font-family:"poppins";
 font-weight:500;
  h1{
    font-size:100px;
  }
  p{
    font-size:28px;
  }

`;


const FooterContainer=styled.div`

display:flex;
flex-direction:column;
align-items:center;
gap:24px;
margin-top:15px;
`

const Rules=styled.div`
  background-color: #FBF1F1;

  width:729px;
  padding:24px;
  display:flex;
  flex-direction:column;
  gap:24px;
  align-items:start;
  justify-content:center;
  
  h1{
  font-size:24px;
  font-weight:700;
  }
  div{
    font-size:16px;
    font-weight:500;
    display:flex;
    flex-direction:column;
    gap:4px;
    width:754;
    
    justify-content:center;

  }
`;
