import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  margin: 0 auto;

  width: 393px;
  min-height: 100vh;

  background: #fff;
`;

export const StatusBar = styled.div`
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 0 25px;

  margin-top: 10px;
  margin-bottom: 20px;

  box-sizing: border-box;
`;

export const Time = styled.div`
  color: #000;

  font-size: 16px;
  font-weight: 600;
`;

export const StatusIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const BackButton = styled.button`
  width: 30px;
  height: 30px;

  margin-top: 20px;
  margin-right: 310px;

  border: none;
  background: transparent;

  cursor: pointer;
`;

export const Title = styled.div`
  width: 343px;

  color: #000;

  font-size: 22px;
  font-weight: 500;

  margin-top: 20px;
  margin-bottom: 40px;
`;

export const Label = styled.div`
  width: 343px;

  color: #000;

  font-size: 14px;
  font-weight: 500;

  margin-bottom: 10px;
`;

export const Input = styled.input`
  width: 343px;

  border: none;
  border-bottom: 1px solid #aaa;

  padding-bottom: 10px;
  margin-bottom: 30px;

  outline: none;

  font-size: 14px;

  &::placeholder {
    color: #aaa;
  }
`;

export const SectionTitle = styled.div`
  width: 343px;

  color: #000;

  font-size: 14px;
  font-weight: 600;

  margin-bottom: 15px;
`;

export const RadioWrap = styled.div`
  width: 343px;

  display: flex;
  flex-direction: column;
  gap: 14px;

  margin-bottom: 30px;
`;

export const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 14px;

  cursor: pointer;

  input {
    display: none;
  }
`;

export const Circle = styled.div`
  width: 18px;
  height: 18px;

  border-radius: 50%;
  border: 1.5px solid
    ${(props) => (props.checked ? "#A065FF" : "#CFCFCF")};

  background: ${(props) =>
    props.checked ? "#A065FF" : "#FFF"};

  display: flex;
  justify-content: center;
  align-items: center;

  color: white;
  font-size: 11px;
`;

export const SmallText = styled.div`
  width: 343px;

  color: #999;

  font-size: 11px;

  margin-top: -10px;
  margin-bottom: 30px;
`;

export const CheckboxWrap = styled.div`
  width: 343px;

  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const CheckboxLabel = styled.label`
  display: flex;
  justify-content: space-between;
  align-items: center;

  font-size: 13px;

  cursor: pointer;

  input {
    display: none;
  }
`;

export const CheckLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const AgreeLine = styled.div`
  width: 343px;
  height: 1px;

  background: #e5e5e5;

  margin-top: -5px;
  margin-bottom: 5px;
`;

export const MoreText = styled.div`
  color: #7b61ff;

  font-size: 12px;

  cursor: pointer;
`;

export const SignUpButton = styled.button`
  width: 343px;
  height: 50px;

  border: none;
  border-radius: 10px;

  background: #a065ff;

  color: white;

  font-size: 16px;
  font-weight: 600;

  margin-top: 40px;
  margin-bottom: 40px;

  cursor: pointer;
`;