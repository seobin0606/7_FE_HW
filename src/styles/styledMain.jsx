import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  margin: 0 auto;

  width: 393px;
  height: 816px;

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

export const BackButton = styled.div`
  width: 30px;
  height: 30px;

  margin-top: 50px;
  margin-right: 310px;

  cursor: pointer;

  margin-bottom: 30px;
`;

export const Title = styled.div`
  color: #000;

  font-size: 22px;
  font-weight: 500;

  width: 343px;

  margin-bottom: 50px;
`;

export const Input = styled.input`
  width: 343px;

  color: #aaa;

  font-size: 14px;

  margin-bottom: 40px;

  outline: none;
  border: none;
  border-bottom: 1px solid #aaa;
`;

export const Line = styled.div`
  width: 120px;
  height: 1px;

  background: #aaa;
`;

export const LoginButton = styled.div`
  width: 343px;
  height: 50px;

  margin-bottom: 20px;

  border-radius: 10px;

  background: #d9d9d9;

  display: flex;
  justify-content: center;
  align-items: center;
`;

export const MenuWrap = styled.div`
  color: #727272;

  font-size: 12px;

  display: flex;
  gap: 10px;

  margin-bottom: 50px;
`;

export const DividerWrap = styled.div`
  width: 343px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  white-space: nowrap;

  margin-bottom: 30px;
`;

export const KakaoButton = styled.div`
  width: 343px;
  height: 50px;

  border-radius: 10px;

  background: #ffeb00;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 15px;
`;

export const NaverButton = styled.div`
  width: 343px;
  height: 50px;

  border-radius: 10px;

  background: #1ec800;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 15px;

  color: white;
`;

export const PhoneButton = styled.div`
  width: 343px;
  height: 50px;

  border-radius: 10px;

  background: #a065ff;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 15px;

  color: white;
`;