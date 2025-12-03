import styled from 'styled-components';

export const Button = styled.button`
  padding:10px 18px;
  background:black;
  border-radius:5px;
  color:white;
  min-width:220px;
  border:none;
  font-size:16px;
  cursor:pointer;
  border:1px solid transparent;
  transition:0.3s background ease-in;

  &:hover{
    background-color:white;
    border:1px solid black;
    color:black;
  }
`;

export const Outline=styled(Button)`
background-color:transparent;
color:black;
border:1px solid black;
&:hover{
  background-color:black;
  color:white;
}

`