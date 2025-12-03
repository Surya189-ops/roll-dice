import styled from "styled-components";
export const SelectNumber=({toggle,isToggle,error})=>{

  const numberSelectArr=[1,2,3,4,5,6];
  
  return(
    <RightSection>
      <Error >{error}</Error>
      <SelectNumberDIv>
        
        {numberSelectArr.map((value) => {
          return <NumberDiv key={value} selected={value===isToggle} onClick={()=>toggle(value)}>{value}</NumberDiv>;
        })}

      </SelectNumberDIv>

      <p>Select Number</p>
      
     </RightSection>
  );
}

const RightSection=styled.div`
  display:flex;
  flex-direction:column;
  align-items:end;
  width:552px;
  height:138px;
  gap:30px;
  p{
  font-size:24px;
  font-weight:700;

  }
`

const SelectNumberDIv=styled.div`
 display:flex;
 gap:24px;
`
const NumberDiv=styled.div`
    height:72px;
    width:72px;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:24px;
    font-weight:bold;
    border:1px solid black;
    background-color:${props=>props.selected?"black":"white"};
    color:${props=>props.selected?"white":"black"};


`
const Error=styled.div`
  color:red;
  font-size:24px;
  font-weight:400;
  margin-bottom:-20px;
`